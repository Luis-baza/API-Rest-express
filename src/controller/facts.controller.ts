import { request, response } from "express";
import { facts } from "../data/facts";

export const getFacts = (_req = request, res = response) => {
  res.status(200).json({ facts });
};

export const getRandomFact = (_req = request, res = response) => {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  res.json({ fact: randomFact });
};
export const addFacts = (req = request, res = response) => {
  if (!req.body) {
    res.json({ error: "El cuerpo de la solicitud está vacío" });
  }
  const { fact } = req.body;
  facts.push(fact);
  res.status(201).json({ fact });
};
