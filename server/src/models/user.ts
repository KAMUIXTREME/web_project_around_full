import mongoose from 'mongoose';

const urlRegex =
  /^https?:\/\/(www\.)?[\w-]+(\.[\w-]+)+(\/[\w._~:/?%#@[\]!$&'()*+,;=-]*)?#?$/i;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: 'Jacques Cousteau',
  },
  about: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: 'Explorador',
  },
  avatar: {
    type: String,
    default:
      'https://practicum-content.s3.us-west-1.amazonaws.com/web-lat/avatar.jpg',
    validate: {
      validator: (value: string) => urlRegex.test(value),
      message: 'El avatar debe ser una dirección URL válida',
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (value: string) => emailRegex.test(value),
      message: 'El correo electrónico no es válido',
    },
  },
  // Aquí se guarda el hash, nunca la contraseña tal cual.
  password: {
    type: String,
    required: true,
    select: false,
  },
});

const User = mongoose.model('User', userSchema);

export default User;
