# Notes for Frontend

## To Handle Specific Errors

```tsx
try {
} catch (error: any) {
  handleAxiosError(error, (err) => {
    if (err.response?.status === 404) {
      // handle 404 specifically
    }
  });
}
```

## Conditionals in Views

```tsx
<View>
  {budgetId === 0 ? (
    <Text></Text>
  ) : transactionList.length === 0 ? (
    <View></View>
  ) : (
    <View></View>
  )}
</View>
```

Read as:

```tsx
if (budgetId === 0) return <Text></Text>;
else if (transactionList.length === 0) return <View></View>;
else return <View></View>;
```
