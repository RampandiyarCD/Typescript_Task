import { User } from "interface/userInterface.ts";
import { user } from "../user.ts";

export const getUsersService = () => {
  const users = user;
  if (!users) {
    return { error: "No Users Found" };
  }
  return users;
};

export const getUsersByIdService = (userId: number) => {
  if (!userId) {
    return { error: "No user Id provided" };
  }
  let users: User;
  user.forEach((data) => {
    if (data.id === userId) {
      users = data;
      return data;
    }
    return { error: "No Users Found" };
  });
  return users;
};

export const createUserService = (data: User) => {
  let users = user.push(data);
  return users;
};
