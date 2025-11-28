import { useForm } from "react-hook-form";
import { resetSchema } from "../../schemas/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../hooks/useAuth";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

type FormData = z.infer<typeof resetSchema>;

export default function ResetPassword() {
  const { token } = useParams();
  const { reset } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(resetSchema)
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) => reset(token!, data.password),
    onSuccess: () => navigate("/login")
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Reset Password</h2>

      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <input
          type="password"
          placeholder="New Password"
          {...register("password")}
          className="border p-2 w-full mb-2"
        />
        {errors.password && <p className="text-red-500">{errors.password.message}</p>}

        <button className="bg-blue-600 text-white p-2 w-full">
          Reset Password
        </button>
      </form>
    </div>
  );
}
