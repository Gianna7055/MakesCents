# MakesCents

Repo for the Makes Cents Capstone Project

## REST API Planning Documentation

[REST API Documentation](RESTAPIDocumentation.md)

# Notes

- Make sure deletes and updates undo the original changes (deleting a transactions means the money is no longer taken out of the account or envelopes)
- Make sure transactions go into the correct budget based on month and year
- Update the gray area when the user is selecting envelopes so that clicking the area outside the box closes it
- Update Transfer Transaction DAO so, if the transfer is updated, the money transfers are correct (possibly undo both money updates are redo them?)
- Update backend so added transactions go into the correct month rather than the current month
- Change transaction delete logic to change to recently deleted instead of hard delete
- Add re-ordering of envelope categories and envelopes
- Add Favorites category
- Paychecks
- I don't think its currently possible for a use to remove an optional field if they entered one bc of update check logic
- Look for repeated code to take out to separate methods (frontend and backend)
- Automatic for paychecks is monthly with one date (for showcase)
- Maybe move accounts to be user based?
- If I remove a transaction from March after April's budget has been created, it wouldn't get updated

# To Start App

1 Tab: in MakesCentsBackend folder: dotnet watch run (or without watch for no hot-reload)
2 Tab: in MakesCentsFrontend folder: npx expo run:ios --device --scheme MakesCents or npx expo start --dev-client --lan
3 Tab: ipconfig getifaddr en0 to get the makesCentsURL IP address (in the datasource.ts file)

# Commands

## To run typegen

0. Navigate to the MakesCentsBackend folder in Visual Studio Terminal
1. Remove-Item -Recurse -Force ../../Frontend/MakesCentsFrontend/types
2. dotnet build
3. dotnet-typegen generate

## To run docFX:

0. Navigate to the MakesCentsBackend folder
1. docfx docfx.json --serve

# Usernames and Password ("[Username]": "[Password]")

"capstoneguest": "1234"
"username": "password"
