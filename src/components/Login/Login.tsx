import { useForm, type SubmitHandler } from "react-hook-form";
import "./Login.css";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

type Inputs = {
  email: string;
  password: string;
};

const schema = yup
  .object({
    email: yup.string().required("campo obrigatório"),
    password: yup.string().required("campo obrigatório"),
  })
  .required();

const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data);
  };

  console.log(watch());

  return (
    <>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1>Login</h1>
          <input type="email" placeholder="Username" {...register("email")} />
          {errors.email && <span>This field is required</span>}
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          {errors.password && <span>This field is required</span>}
          <button type="submit">Entrar</button>
        </form>
      </div>
    </>
  );
};

export default Login;
