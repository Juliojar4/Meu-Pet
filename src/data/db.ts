import usersData from "./mock/users.json";
import petsData from "./mock/pets.json";
import remindersData from "./mock/reminders.json";

export const db = {
  users: usersData,
  pets: petsData,
  reminders: remindersData,
};

export function getPetsByUserId(userId: string) {
  return db.pets.filter((pet) => pet.id_usuario === userId);
}

export function getRemindersByUserId(userId: string) {
  const userPets = getPetsByUserId(userId);
  const petIds = userPets.map((p) => p.id);
  return db.reminders.filter((r) => petIds.includes(r.id_pet));
}
