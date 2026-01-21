import bcrypt from 'bcryptjs';
const generateHash = async (payload, saltRound = 10) => {
  const salt = await bcrypt.genSalt(saltRound);
  return bcrypt.hash(payload, salt);
};
const matchHash = async (raw, hash) => {
  const result = await bcrypt.compare(raw, hash);
  return result;
};


export {
  generateHash,
  matchHash
};