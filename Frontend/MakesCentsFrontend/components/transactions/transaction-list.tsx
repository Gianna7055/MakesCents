import React from "react";
import { View, Text } from "react-native";
import { SummaryTransactionDTOModel } from "@/types/summary-transaction-dto-model";
import TransactionCard from "@/components/transactions/transaction-card";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles, screenHeight } from "@/css/globalStyles";

type TransactionListProps = {
  budgetId: number;
  transactions: SummaryTransactionDTOModel[];
};

export default function TransactionList(props: TransactionListProps) {
  const budgetId = props.budgetId;

  const transactionList = (props.transactions || []).map((transaction) => {
    return (
      <TransactionCard
        key={transaction.transactionId}
        transaction={transaction}
      />
    );
  });
  return (
    <SafeAreaView>
      <View style={{ marginVertical: -(screenHeight * 0.02) }}>
        {budgetId === 0 ? (
          <Text>Select a budget</Text>
        ) : transactionList.length === 0 ? (
          <View style={globalStyles.emptyListContainer}>
            <Text style={globalStyles.emptyListText}>No Transactions</Text>
          </View>
        ) : (
          transactionList
        )}
      </View>
    </SafeAreaView>
  );
}
