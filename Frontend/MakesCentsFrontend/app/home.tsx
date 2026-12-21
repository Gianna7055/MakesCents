import React, { useEffect, useState } from "react";
import { globalStyles, screenHeight, screenWidth } from "@/css/globalStyles";
import BottomNavBar from "@/components/bottom-nav-bar";
import {
  ScrollView,
  Image,
  StyleSheet,
  View,
  Text,
  Modal,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { AxiosResponse } from "axios";
import makesCentsAxios from "@/data/datasource";
import { GetBudgetResponse } from "@/types/get-budget-response";
import { storage } from "@/data/storage";
import { Button } from "@/components/buttons/button";
import { router } from "expo-router";
import ScreenWrapper from "@/components/ui/screen-wrapper";
import { handleAxiosError } from "@/utils/axiosErrorHandler";
import { jsonReviver } from "@/utils/mappers/jsonReplacer";
import { GetUserBudgetsResponse } from "@/types/get-user-budgets-response";
import { SummaryBudgetResponse } from "@/types/summary-budget-response";
import { useBudget } from "@/context/budget-context";

export default function Home() {
  const [budgetModalVisible, setBudgetModalVisible] = useState<boolean>(false);
  const [budgets, setBudgets] = useState<SummaryBudgetResponse[]>([]);
  const { budgetId, budgetMonthId } = useBudget();

  // Home constructor
  useEffect(() => {
    const main = async () => {
      // Check if there is a budget selected currently
      const storedBudgetId = await storage.getBudgetId();
      if (storedBudgetId == null || storedBudgetId == 0) {
        // Get the list of budgets the user has access to
        try {
          // Get the list from axios
          const axiosResponse: AxiosResponse =
            await makesCentsAxios.get(`api/budgets`);
          // Get the response
          const response: GetUserBudgetsResponse = JSON.parse(
            JSON.stringify(axiosResponse.data),
            jsonReviver,
          );
          // Log the response
          console.log("Response:", response);
          // Make sure a response was received
          if (response) {
            // If there are budgets, show the budget modal
            if (response.budgets.length > 0) {
              setBudgets(response.budgets);
              setBudgetModalVisible(true);
            }
            // If the user has no budgets, move to a "create first budget" screen
            else {
            }
          }
        } catch (error: any) {
          handleAxiosError(error, (err) => {});
        }
      } else {
        setBudgetId(storedBudgetId);
      }

      // Check if a budget is currently selected
      if (budgetId == null || budgetId === 0) {
        // Get the current year and month
        const now: Date = new Date();
        const year: number = now.getFullYear();
        const month: string = now.toLocaleString("default", { month: "long" });

        try {
          // Get the budget id from axios
          const axiosResponse: AxiosResponse = await makesCentsAxios.get(
            `/api/budgets/year/${year}/month/${month}`,
          );

          // Get the response
          const response: GetBudgetResponse = JSON.parse(
            JSON.stringify(axiosResponse.data),
            jsonReviver,
          );
          // Log the response
          console.log("Response:", response);
          if (response) {
            // Store the budget id in storage
            storage.saveBudgetId(response.budget.budgetId);
          }
        } catch (error: any) {
          handleAxiosError(error, (err) => {});
        }
      }

      // Check if a budget month is currently selected
    };

    // Call to main
    main();
  }, []);

  useEffect(() => {
    if (!budgetMonthId) return; // skips null (loading) and 0 (none)
    loadMonthData(budgetMonthId);
  }, [budgetMonthId]);

  const AddTransactionClickEH = () => {
    // Navigate to create a new transaction
    router.push(
      //`/new-edit-screens/new-edit-transaction?paramTransactionId=${6}&paramTransactionType=${2}`,
      `/new-edit-screens/new-edit-transaction`,
    );
  };

  return (
    <ScreenWrapper>
      <ScrollView>
        <View style={styles.vertLogoContainer}>
          <Image
            source={require("@/assets/images/MakesCentsVertLogo.png")}
            style={styles.vertLogo}
          />
        </View>
        {}
        <Button
          name="Add a Transaction"
          onPress={AddTransactionClickEH}
          variant="secondary"
          textStyle={[globalStyles.centeredTitle, { fontWeight: "regular" }]}
        />
      </ScrollView>

      {/* Modal for budget selection*/}
      <Modal visible={budgetModalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={[globalStyles.centeredTitle, { marginBottom: 15 }]}>
              Select a Budget
            </Text>
            <FlatList
              data={budgets}
              keyExtractor={(budget) => budget.budgetId.toString()}
              renderItem={({ item: budget }) => (
                <TouchableOpacity
                  style={styles.budgetItem}
                  onPress={async () => {
                    try {
                      await storage.saveBudgetId(budget.budgetId);
                    } catch (error) {
                      console.error("Failed to save budget", error);
                    }
                    setBudgetId(budget.budgetId);
                    setBudgetModalVisible(false);
                  }}
                >
                  <Text>{budget.budgetName}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
      <BottomNavBar />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  vertLogoContainer: {
    alignItems: "center",
    marginTop: screenHeight * 0.08,
    marginBottom: screenHeight * 0.03,
  },
  vertLogo: {
    width: screenWidth * 0.9, // 60% of screen width
    height: screenWidth * 1.5 * 0.5, // maintain aspect ratio ~2:1
    resizeMode: "contain",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    maxHeight: "70%",
  },
  budgetItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
