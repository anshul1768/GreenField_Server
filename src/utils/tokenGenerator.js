import jwt from "jsonwebtoken";

const tokenGenerator = async (email, password,id) => {
  const token = await jwt.sign({ email, password,id }, process.env.TOKEN_SECRET, {
    expiresIn: "100d",
  });
  return token;
};



const tokenDecoder = async (token) => {
  const result = await jwt.verify(token, process.env.TOKEN_SECRET);
  return result;
};
export { tokenGenerator, tokenDecoder };
