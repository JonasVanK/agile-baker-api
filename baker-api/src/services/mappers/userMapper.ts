import { JwtPayload } from "jsonwebtoken";
import { User } from "../../types/index";
import { employees } from "../../entities/employeesEntity";

export const MapJwtUser = (user: JwtPayload): User => {
  const userType: User = {
    id: user.id,
    first_name: user.first_name,
    last_name: user.last_name,
    is_admin: user.is_admin,
    difficulty: user.difficulty,
    active: user.active,
    image: user.image,
  } as User;
  return userType;
};
export const MapUser = (user: employees): User => {
    const userType: User = {
      id: user.people_id,
      first_name: user.person.first_name,
      last_name: user.person.last_name,
      is_admin: user.is_admin,
      difficulty: user.difficulty,
      active: user.active,
      image: user.image,
    } as User;
    return userType;
  };
