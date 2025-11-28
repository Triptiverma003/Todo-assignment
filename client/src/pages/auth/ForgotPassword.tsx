import { useForm } from "react-hook-form";
import { forgotSchema } from "../../schemas/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../hooks/useAuth";
import { useMutation } from "@tanstack/react-query";

type FormData = z.infer<typeof forgotSchema>;

export default function ForgotPassword() {
  const { forgot } = useAuth();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(forgotSchema)
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) => forgot(data.email),
    onSuccess: () => alert("Reset link sent to your email!")
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Forgot Password</h2>

      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <input
          placeholder="Enter your email"
          {...register("email")}
          className="border p-2 w-full mb-3"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        <button className="bg-blue-600 text-white p-2 w-full">
          Send Reset Link
        </button>
      </form>
    </div>
  );
}
