
import { Amplify } from "aws-amplify"

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "ap-south-1_7so8BF1ia",
      userPoolClientId: "scmchii35h8ddti4k0ek7rfhj"
    }
  }
})