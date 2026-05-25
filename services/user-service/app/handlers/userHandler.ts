import { APIGatewayProxyEventV2 } from "aws-lambda";
import { UserService } from "../service/userService";
import { UserRepository } from "../repository/userRepository";
import { ErrorResponse } from "../utility/response";
import middy from "@middy/core";
import bodyParser from "@middy/http-json-body-parser";

const service = new UserService();


export const Signup = middy ((event: APIGatewayProxyEventV2) => {

  return service.CreateUser(event);
  
}).use(bodyParser());


export const Login = async (event: APIGatewayProxyEventV2) => {

  return service.UserLogin(event);
};


export const Verify = async (event: APIGatewayProxyEventV2) => {
  return service.VerifyUser(event);
};


export const Profile = async (event: APIGatewayProxyEventV2) => {
    const httpMethod = event.requestContext.http.method;
    if(httpMethod === "POST") {
        return service.CreateProfile(event);
    } else if (httpMethod === "GET") {
        return service.GetProfile(event);
    } else if (httpMethod === "PUT") {
        return service.EditProfile(event);
    }else {
        return ErrorResponse(404, "Invalid HTTP method for Profile endpoint");
    }
};

export const Cart = async (event: APIGatewayProxyEventV2) => {
    const httpMethod = event.requestContext.http.method;
    if(httpMethod === "POST") {
        return service.CreateCart(event);
    } else if (httpMethod === "GET") {
        return service.GetCart(event);
    } else if (httpMethod === "PUT") {
        return service.UpdateCart(event);
    }else {
        return ErrorResponse(404, "Invalid HTTP method for Cart endpoint");
    }
};

export const Payment = async (event: APIGatewayProxyEventV2) => {
    const httpMethod = event.requestContext.http.method;
    if(httpMethod === "POST") {
        return service.CreatePaymentMethod(event);
    }else if (httpMethod === "GET") {
        return service.GetPaymentMethods(event);
    } else if (httpMethod === "PUT") {
        return service.UpdatePaymentMethod(event);
    }else {
        return ErrorResponse(404, "Invalid HTTP method for Payment endpoint");
    }
};


