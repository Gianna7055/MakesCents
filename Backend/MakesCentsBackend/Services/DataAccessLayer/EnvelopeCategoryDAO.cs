/*
 * Gianna Ross
 * Makes Cents
 * Sources: 
 */
using Dapper;
using MakesCentsBackend.Models;
using MySqlConnector;

namespace MakesCentsBackend.Services.DataAccessLayer
{
    /// <summary>
    /// Data access object for envelope categories
    /// </summary>
    public class EnvelopeCategoryDAO
    {
        // Class level variables
        string query = "";
        private readonly MySqlConnection _connection;
        private readonly AuthorizationService _authService;

        /// <summary>
        /// Parameterized constructor to bring in DI variables
        /// </summary>
        /// <param name="connection"></param>
        public EnvelopeCategoryDAO(MySqlConnection connection, AuthorizationService authService)
        {
            _connection = connection;
            _authService = authService;
        }

        /// <summary>
        /// DAO method to create an envelope category
        /// </summary>
        /// <param name="envelopeCategory"></param>
        /// <returns></returns>
        public async Task<BaseIdResponse> CreateEnvelopeCategoryAsync(CreateEnvelopeCategoryRequest envelopeCategory)
        {
            // Declare and initialize
            query = """
                INSERT INTO envelope_category (budget_id, envelope_category_name)
                VALUES (@BudgetId, @EnvelopeCategoryName);
                SELECT LAST_INSERT_ID();
                """;
            int envelopeCategoryId;

            // Make sure the budget belongs to the user
            if (!await _authService.VerifyUserOwnsBudgetAsync(envelopeCategory.BudgetId, envelopeCategory.UserId))
            {
                return new BaseIdResponse(403, "Budget does not belong to the current user");
            }
            // Execute the request and get the new id for the envelope category
            try
            {
                // Execute the async scalar method
                envelopeCategoryId = await _connection.ExecuteScalarAsync<int>(query, envelopeCategory);
            }
            catch (MySqlException ex)
            {
                // Check if the error is 1062
                if (ex.Number == 1062)
                {
                    // Check if the error is due to a non-unique name
                    if (ex.Message.Contains("'unique_category_name'"))
                    {
                        return new BaseIdResponse(400, "Category name already exists in this budget");
                    }
                }
                return new BaseIdResponse(500, $"{ex.Number}: {ex.Message}");
            }
            catch (Exception ex)
            {
                // Return the issue
                return new BaseIdResponse(500, $"{ex.Message}");
            }
            // Return the new id
            return new BaseIdResponse(201, "Envelope category created successfully", envelopeCategoryId);
        }

        /// <summary>
        /// DAO method to get all envelope categories (with their envelopes) for a given budget month.
        /// Sinking fund envelopes are persistent (no month context needed); rollover envelopes are
        /// joined to this month's instance. The budget_id is derived via a join to budget_month
        /// rather than taken as a separate parameter, since a budget_month_id already implies it.
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public async Task<GetAllEnvelopeCategoriesResponse> GetAllEnvelopeCategoriesAsync(BaseIdRequest request)
        {
            // Declare and initialize
            GetAllEnvelopeCategoriesResponse allEnvelopeCategoriesResponse = new GetAllEnvelopeCategoriesResponse();
            List<SummaryEnvelopeCategoryResponse> envelopeCategoryResponses;
            List<SummaryEnvelopeResponse> sinkingFundResponses;
            List<SummaryEnvelopeResponse> rolloverResponses;
            Dictionary<int, SummaryEnvelopeCategoryResponse> envelopeCategoryLookup;

            // Make sure this budget month belongs to the user
            if (!await _authService.VerifyUserOwnsBudgetMonthAsync(request.EntityId, request.UserId))
            {
                return new GetAllEnvelopeCategoriesResponse(403, "Budget does not belong to the current user");
            }
            // Set up the query to get the envelope categories - budget_id comes from the join to
            // budget_month rather than being passed in separately
            query = """
                SELECT 
                    envelope_category.envelope_category_id as EnvelopeCategoryId,
                    envelope_category.budget_id as BudgetId,
                    envelope_category.envelope_category_name as EnvelopeCategoryName
                FROM envelope_category
                INNER JOIN budget_month ON budget_month.budget_id = envelope_category.budget_id
                WHERE budget_month.budget_month_id = @BudgetMonthId;
                """;
            // Read the envelope categories
            envelopeCategoryResponses = (await _connection.QueryAsync<SummaryEnvelopeCategoryResponse>(query, new { BudgetMonthId = request.EntityId })).ToList();

            // Set up the query for reading the sinking fund envelopes (persistent, no month context needed)
            query = """
                SELECT 
                    sinking_fund_envelope.sinking_fund_envelope_id AS EnvelopeId,
                    sinking_fund_envelope.envelope_category_id AS EnvelopeCategoryId,
                    sinking_fund_envelope.envelope_name AS EnvelopeName,
                    sinking_fund_envelope.remaining_amount AS RemainingAmount,
                    true AS IsSinkingFund
                FROM sinking_fund_envelope
                INNER JOIN envelope_category ON envelope_category.envelope_category_id = sinking_fund_envelope.envelope_category_id
                INNER JOIN budget_month ON budget_month.budget_id = envelope_category.budget_id
                WHERE budget_month.budget_month_id = @BudgetMonthId;
                """;
            // Read the sinking fund envelopes
            sinkingFundResponses = (await _connection.QueryAsync<SummaryEnvelopeResponse>(query, new { BudgetMonthId = request.EntityId })).ToList();

            // Set up the query for reading the rollover envelopes, joined to this month's instance (if activated)
            query = """
                SELECT 
                    rollover_envelope.rollover_envelope_id AS EnvelopeId,
                    rollover_envelope.envelope_category_id AS EnvelopeCategoryId,
                    rollover_envelope.envelope_name AS EnvelopeName,
                    rollover_envelope_month.remaining_amount AS RemainingAmount,
                    false AS IsSinkingFund
                FROM rollover_envelope
                INNER JOIN envelope_category ON envelope_category.envelope_category_id = rollover_envelope.envelope_category_id
                INNER JOIN budget_month ON budget_month.budget_id = envelope_category.budget_id
                LEFT JOIN rollover_envelope_month 
                    ON rollover_envelope_month.rollover_envelope_id = rollover_envelope.rollover_envelope_id
                    AND rollover_envelope_month.budget_month_id = @BudgetMonthId
                WHERE budget_month.budget_month_id = @BudgetMonthId;
                """;
            // Read the rollover envelopes
            rolloverResponses = (await _connection.QueryAsync<SummaryEnvelopeResponse>(query, new { BudgetMonthId = request.EntityId })).ToList();

            // Create a dictionary for the envelope categories
            envelopeCategoryLookup = envelopeCategoryResponses.ToDictionary(category => category.EnvelopeCategoryId);
            // Loop through both envelope lists together to put them in the correct categories
            foreach (SummaryEnvelopeResponse envelope in sinkingFundResponses.Concat(rolloverResponses))
            {
                // Get the envelope category for each envelope
                if (envelopeCategoryLookup.TryGetValue(envelope.EnvelopeCategoryId, out SummaryEnvelopeCategoryResponse? singleEnvelopeCategory))
                {
                    // Add the envelope to the envelope category
                    singleEnvelopeCategory.Envelopes.Add(envelope);
                }
            }
            // Sort each category's envelopes alphabetically
            foreach (SummaryEnvelopeCategoryResponse category in envelopeCategoryResponses)
            {
                category.Envelopes = category.Envelopes
                    .OrderBy(envelope => envelope.EnvelopeName, StringComparer.OrdinalIgnoreCase)
                    .ToList();
            }

            // Set the envelope list of the envelope category to the existing list
            allEnvelopeCategoriesResponse.EnvelopeCategories = envelopeCategoryResponses;
            // Set the status and message for the envelope category response
            allEnvelopeCategoriesResponse.HttpStatus = 200;
            allEnvelopeCategoriesResponse.Message = "Envelope categories found";
            // Return the envelope category
            return allEnvelopeCategoriesResponse;
        }


        public async Task<GetEnvelopeCategoryResponse> GetEnvelopeCategoryAsync(BaseIdRequest request)
        {
            // Declare and initialize
            GetEnvelopeCategoryResponse response = new GetEnvelopeCategoryResponse();

            // Make sure the envelope category belongs to the user
            if (!await _authService.VerifyUserOwnsEnvelopeCategoryAsync(request.EntityId, request.UserId))
            {
                // Return the false result
                return new GetEnvelopeCategoryResponse(403, "Envelope category does not belong to the current user");
            }

            // Set up the query to get the envelope category
            query = """
                SELECT 
                    envelope_category.budget_id as BudgetId,
                    envelope_category.envelope_category_name as EnvelopeCategoryName
                FROM envelope_category
                WHERE envelope_category.envelope_category_id = @EnvelopeCategoryId;
                """;
            // Read the envelope category
            response.EnvelopeCategory = await _connection.QuerySingleAsync<GetEnvelopeCategoryDTOModel>(query, new { EnvelopeCategoryId = request.EntityId });
            // Make sure the envelope category was found
            if (response.EnvelopeCategory == null)
            {
                // Return the issue
                return new GetEnvelopeCategoryResponse(404, "Envelope not found");
            }
            // Set the status and message for the envelope response
            response.HttpStatus = 200;
            response.Message = "Envelope category found";
            // Return the response
            return response;
        }

        /// <summary>
        /// DAO method to update an envelope category based on the given fields
        /// </summary>
        /// <param name="envelopeCategory"></param>
        /// <returns></returns>
        public async Task<BaseIdResponse> UpdateEnvelopeCategoryAsync(UpdateEnvelopeCategoryRequest envelopeCategory)
        {
            // Declare and initialize
            List<string> updates = new List<string>();
            int rowsAffected;

            // Make sure the envelope category belongs to the user
            if (!await _authService.VerifyUserOwnsEnvelopeCategoryAsync(envelopeCategory.EnvelopeCategoryId, envelopeCategory.UserId))
            {
                return new BaseIdResponse(403, "Envelope category does not belong to the current user", envelopeCategory.EnvelopeCategoryId);
            }
            // Check each nullable field to see if update is necessary
            if (envelopeCategory.EnvelopeCategoryName != null)
            {
                updates.Add("envelope_category_name = @EnvelopeCategoryName");
            }
            // If no fields to update, return early
            if (updates.Count == 0)
            {
                return new BaseIdResponse(400, "No fields to update");
            }
            // Assemble the query
            query = $"""
                UPDATE envelope_category 
                SET {string.Join(", ", updates)}
                WHERE envelope_category_id = @EnvelopeCategoryId
                """;
            try
            {
                // Execute the query
                rowsAffected = await _connection.ExecuteAsync(query, envelopeCategory);
            }
            catch (MySqlException ex)
            {
                // Check if the error is 1062
                if (ex.Number == 1062)
                {
                    // Check if the error is due to a non-unique name
                    if (ex.Message.Contains("'unique_category_name'"))
                    {
                        return new BaseIdResponse(400, "Category name already exists in this budget");
                    }
                }
                return new BaseIdResponse(500, $"{ex.Number}: {ex.Message}");
            }
            catch (Exception ex)
            {
                // Return the issue
                return new BaseIdResponse(500, $"{ex.Message}");
            }

            // Make sure the row was affected
            if (rowsAffected == 1)
            {
                return new BaseIdResponse(200, "Envelope category updated successfully", envelopeCategory.EnvelopeCategoryId);
            }
            else if (rowsAffected == 0)
            {
                return new BaseIdResponse(404, "Envelope category not found");
            }
            else
            {
                return new BaseIdResponse(400, "An error occurred");
            }
        }

        /// <summary>
        /// DAO method to delete an envelope category. Cascades to remove every sinking fund and
        /// rollover envelope in it as well.
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public async Task<BaseResponse> DeleteEnvelopeCategoryAsync(BaseIdRequest request)
        {
            // Declare and initialize
            query = """
                DELETE FROM envelope_category 
                WHERE envelope_category_id = @EnvelopeCategoryId
                """;
            int rowsAffected;

            // Make sure the envelope category belongs to the user
            if (!await _authService.VerifyUserOwnsEnvelopeCategoryAsync(request.EntityId, request.UserId))
            {
                return new BaseIdResponse(403, "Envelope category does not belong to the current user");
            }
            // Execute the query
            rowsAffected = await _connection.ExecuteAsync(query, new { EnvelopeCategoryId = request.EntityId });

            // Check the number of rows found
            if (rowsAffected == 0)
            {
                // Return that the envelope category was not found
                return new BaseResponse(404, "Envelope category not found");
            }
            // Return the success
            return new BaseResponse(200, "Envelope category deleted successfully");
        }
    }
}