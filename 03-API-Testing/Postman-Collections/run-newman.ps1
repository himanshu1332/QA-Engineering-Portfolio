# Run Postman collection headless via Newman (requires: npm install -g newman)
npx newman run "$PSScriptRoot\Order-Management-CRM.postman_collection.json" `
  -e "$PSScriptRoot\Local-Mock.postman_environment.json" `
  --reporters cli
