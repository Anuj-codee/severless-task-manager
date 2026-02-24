
import { Amplify } from "aws-amplify"

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "ap-south-1_7so8BF1ia",
      userPoolClientId: "2m6egi4o9vhd47jjfmtt1bjtva"
      // userPoolId: "ap-south-1_keY62LiR7",
      // userPoolClientId: "5dmhqdqanhvjfah8j55bhgt668"
    }
  }
})