"use client";
import Link from "next/link";
import {
  IconHeart,
  IconKey,
  IconLoader,
  IconLock,
  IconLockOpen,
  IconPackage,
  IconShoppingBag,
  IconUser,
} from "@tabler/icons-react";
import { authActions, UserData } from "@/app/(auth)/slice/auth.Slice";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { passwordSchema, passwordValues } from "../schema/PasswordSchema";
import { changePassword } from "../services/Password.actions";
import { toast } from "sonner";
import { deleteToken } from "@/app/(auth)/auth/auth.Actions";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { cartActions } from "@/features/cart/slices/CartSlice";
import { wishListActions } from "@/features/wishlist/slice/WishListSlice";
export default function PersonalData() {
  const userData: UserData | null = localStorage.getItem("userData")
    ? JSON.parse(localStorage.getItem("userData") as string)
    : null;

  const [currentPassword, setCurrentPassword] = useState(false);
  const [newPassword, setNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(false);

  const { logOut } = authActions;
  const { logOutCart } = cartActions;
  const { clearWish } = wishListActions;
  const dispatch = useDispatch();
  const router = useRouter();

  const Icons = {
    lock: <IconLock />,
    unlock: <IconLockOpen />,
  };

  const {
    register,
    reset,
    setError,
    handleSubmit,
    formState: { errors, isValid, isDirty, isSubmitting },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: passwordValues) => {
    const payload = await changePassword(values);
    if (payload.success) {
      toast.success("password changed successfully");
      await deleteToken();
      setTimeout(() => {
        dispatch(logOut());
        dispatch(logOutCart());
        dispatch(clearWish());
        router.push("/signin");
      }, 2000);
    }
    if (!payload.success) {
      if (payload.fieldErrors) {
        for (const [key, message] of Object.entries(payload.fieldErrors)) {
          setError(key as keyof passwordValues, { message: message[0] });
        }
      }

      toast.error(payload.message);
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <aside className="space-y-6 lg:col-span-1">
        <section className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex size-24 items-center justify-center rounded-full bg-violet-100 text-3xl font-bold text-violet-700 ring-4 ring-violet-50">
              {userData?.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              {userData?.name}
            </h2>
            <p className="mt-1 text-sm text-gray-500">{userData?.email}</p>
            <span className="mt-3 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold capitalize text-violet-700">
              {userData?.role}
            </span>
          </div>

          <div className="my-6 border-t border-gray-100" />

          <nav aria-label="Account navigation" className="space-y-2">
            <Link
              href="/profile"
              aria-current="page"
              className="flex items-center gap-3 rounded-xl bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700"
            >
              <IconUser size={18} />
              Profile information
            </Link>
            <Link
              href="/orders"
              className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-violet-50 hover:text-violet-700"
            >
              <IconPackage size={18} />
              My orders
            </Link>
            <Link
              href="/wishlist"
              className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-violet-50 hover:text-violet-700"
            >
              <IconHeart size={18} />
              My wishlist
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-violet-50 hover:text-violet-700"
            >
              <IconShoppingBag size={18} />
              Cart
            </Link>
          </nav>
        </section>
      </aside>

      <div className="space-y-6 lg:col-span-2 ">
        <section className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Personal information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your details used for account communication
              </p>
            </div>
            <div className="flex gap-3">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                <IconUser size={15} />
                Profile details
              </span>
            </div>
          </div>

          <div className="grid gap-3">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </span>
              <input
                type="text"
                defaultValue={userData?.name}
                readOnly
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-700">
                Email
              </span>
              <input
                type="email"
                defaultValue={userData?.email}
                readOnly
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-700">
                Phone Number
              </span>
              <input
                type="tel"
                defaultValue="01145632656"
                readOnly
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Change Password
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your details used for account communication
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
              <IconKey size={15} />
              Password
            </span>
          </div>

          <div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-3">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-gray-700">
                    Current Password
                  </span>
                  <div className="relative">
                    <input
                      type={currentPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      {...register("currentPassword")}
                      className="w-full pe-10 placeholder:text-sm placeholder:font-bold font-semibold rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
                    />
                    <div
                      onClick={() => setCurrentPassword(!currentPassword)}
                      className="absolute top-1/2 right-3 -translate-y-1/2"
                    >
                      {currentPassword ? Icons.unlock : Icons.lock}
                    </div>
                  </div>
                  {errors?.currentPassword && (
                    <div className="text-red-500 text-sm mt-1 font-semibold">
                      {errors?.currentPassword.message}
                    </div>
                  )}
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-gray-700">
                    New Password
                  </span>
                  <div className="relative">
                    <input
                      type={newPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      {...register("password")}
                      className="w-full pe-10 placeholder:text-sm placeholder:font-bold font-semibold rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
                    />
                    <div
                      onClick={() => setNewPassword(!newPassword)}
                      className="absolute top-1/2 right-3 -translate-y-1/2"
                    >
                      {newPassword ? Icons.unlock : Icons.lock}
                    </div>
                  </div>
                  {errors?.password && (
                    <div className="text-red-500 text-sm mt-1 font-semibold">
                      {errors?.password.message}
                    </div>
                  )}
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-gray-700">
                    Confirm Password
                  </span>
                  <div className="relative">
                    <input
                      type={confirmPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      {...register("rePassword")}
                      className="w-full pe-10 placeholder:text-sm placeholder:font-bold font-semibold rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
                    />
                    <div
                      onClick={() => setConfirmPassword(!confirmPassword)}
                      className="absolute top-1/2 right-3 -translate-y-1/2"
                    >
                      {confirmPassword ? Icons.unlock : Icons.lock}
                    </div>
                  </div>
                  {errors?.rePassword && (
                    <div className="text-red-500 text-sm mt-1 font-semibold">
                      {errors?.rePassword.message}
                    </div>
                  )}
                </label>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-gray-500">
                  Your information is kept private and secure.
                </p>
                <button
                  type="submit"
                  disabled={!isValid || !isDirty}
                  className="btn-primary inline-flex items-center justify-center gap-2 self-start sm:self-auto disabled:cursor-not-allowed! disabled:bg-violet-950!"
                >
                  {isSubmitting ? (
                    <div className="felx items-center justify-center">
                      <IconLoader className="animate-spin" />
                    </div>
                  ) : (
                    "Change Password"
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
