import { APIGatewayProxyEvent, APIGatewayProxyEventV2 } from "aws-lambda";
import { SuccessResponse, ErrorResponse } from "../utility/response";

export class UserService {
  constructor() {}

  //user creation, validation, & login
  async CreateUser(event: APIGatewayProxyEventV2) {
    const requestBody = JSON.parse(event.body || "{}");
    console.log("email: ", requestBody.email);
    console.log("password: ", requestBody.password);
    return SuccessResponse({ message: "Response from CreateUser" });
  }

  async UserLogin(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from UserLogin" });
  }

  async VerifyUser(event: APIGatewayProxyEventV2) {
    console.log("VerifyUser called with event: ", event.body);
    return SuccessResponse({ message: "Response from VerifyUser" });
  }

  //user profile management
  async CreateProfile(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from CreateProfile" });
  }

  async GetProfile(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from GetProfile" });
  }

  async EditProfile(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from EditProfile" });
  }

  //cart management
  async CreateCart(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from CreateCart" });
  }
  async GetCart(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from GetCart" });
  }
  async UpdateCart(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from UpdateCart" });
  }

  //payment processing
  async CreatePaymentMethod(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from CreatePaymentMethod" });
  }
  async GetPaymentMethods(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from GetPaymentMethods" });
  }
  async UpdatePaymentMethod(event: APIGatewayProxyEventV2) {
    return SuccessResponse({ message: "Response from UpdatePaymentMethod" });
  }
}
