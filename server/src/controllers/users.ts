import type { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/user.js';
import HttpError from '../utils/http-error.js';
import { JWT_SECRET } from '../config.js';

const MIN_PASSWORD_LENGTH = 8;
const SALT_ROUNDS = 10;

type UserFields = {
  _id: unknown;
  name: string;
  about: string;
  avatar: string;
  email: string;
};

// Lo que ven las demás personas: nombre, descripción y avatar.
const toPublicUser = (user: UserFields) => ({
  _id: user._id,
  name: user.name,
  about: user.about,
  avatar: user.avatar,
});

// Lo que ve el dueño de la cuenta: además, su correo. Nunca el hash.
const toOwnUser = (user: UserFields) => ({
  ...toPublicUser(user),
  email: user.email,
});

const userNotFound = () =>
  new HttpError(404, 'No se encontró ningún usuario con ese id');

export const createUser = async (req: Request, res: Response) => {
  const { email, password, name, about, avatar } = req.body ?? {};

  if (!email || !password) {
    throw new HttpError(400, 'Los campos email y password son obligatorios');
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'Los campos email y password deben ser texto');
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new HttpError(
      400,
      `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`,
    );
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const user = await User.create({
      email,
      password: hashedPassword,
      name,
      about,
      avatar,
    });

    res.status(201).send(toOwnUser(user));
  } catch (err: unknown) {
    if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
      throw new HttpError(409, 'Ese correo electrónico ya está registrado');
    }

    throw err;
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    throw new HttpError(400, 'Los campos email y password son obligatorios');
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'Los campos email y password deben ser texto');
  }

  const user = await User.findOne({ email }).select('+password');
  const isPasswordCorrect = user
    ? await bcrypt.compare(password, user.password)
    : false;

  // Mismo mensaje para un correo desconocido y una contraseña incorrecta.
  if (!user || !isPasswordCorrect) {
    throw new HttpError(401, 'Correo electrónico o contraseña incorrectos');
  }

  const token = jwt.sign({ _id: user._id.toString() }, JWT_SECRET, {
    expiresIn: '7d',
  });

  res.send({ token, user: toOwnUser(user) });
};

export const getUsers = async (_req: Request, res: Response) => {
  const users = await User.find({});
  res.send(users.map(toPublicUser));
};

export const getCurrentUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?._id);

  if (!user) {
    throw userNotFound();
  }

  res.send(toOwnUser(user));
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw userNotFound();
  }

  const isOwner = user._id.toString() === req.user?._id;
  res.send(isOwner ? toOwnUser(user) : toPublicUser(user));
};

// Las dos rutas de actualización usan siempre el _id del token:
// nadie puede editar el perfil de otra persona.
export const updateProfile = async (req: Request, res: Response) => {
  const { name, about } = req.body ?? {};
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { name, about },
    { returnDocument: 'after', runValidators: true },
  );

  if (!user) {
    throw userNotFound();
  }

  res.send(toOwnUser(user));
};

export const updateAvatar = async (req: Request, res: Response) => {
  const { avatar } = req.body ?? {};
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { avatar },
    { returnDocument: 'after', runValidators: true },
  );

  if (!user) {
    throw userNotFound();
  }

  res.send(toOwnUser(user));
};
