import { ObjectId } from "mongodb";

import { trainCollection, type NewTrain, type Train } from "./train.model.ts";

const loadAllTrains = async (): Promise<Train[]> => {
  // `createdBy` is internal ownership metadata and is not part of the public
  // train search response.
  return trainCollection.find({}, { projection: { createdBy: 0 } }).toArray();
};

const createTrain = async (
  input: NewTrain,
  createdBy: string
): Promise<Train> => {
  const now = new Date().toISOString();
  const train: Train = {
    _id: new ObjectId().toHexString(),
    ...input,
    timezone: "Asia/Dhaka",
    capacity: 100,
    confirmedCount: 0,
    createdBy,
    createdAt: now,
    updatedAt: now,
  };

  await trainCollection.insertOne(train);
  return train;
};

export default {
  loadAllTrains,
  createTrain,
};
