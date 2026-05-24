"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
interface Reservation {
  id: string;
  quantity: number;
  status: string;
  expiresAt: string;

  inventory: {
    product: {
      name: string;
    };
  };
}

export default function ReservationPage()
 {
  const [reservation, setReservation] =
    useState<Reservation | null>(null);
  const params = useParams();
  const router = useRouter();
  const [timeLeft, setTimeLeft] =
    useState("");

  useEffect(() => {
    fetchReservation();
  }, []);

  useEffect(() => {
    if (!reservation) return;

    const interval = setInterval(() => {

      const expiryTime = new Date(
        reservation.expiresAt
      ).getTime();

      const now = new Date().getTime();

      const difference = expiryTime - now;

      if (difference <= 0) {
        setTimeLeft("Expired");
        clearInterval(interval);
        return;
      }

      const minutes = Math.floor(
        difference / 1000 / 60
      );

      const seconds = Math.floor(
        (difference / 1000) % 60
      );

      setTimeLeft(
        `${minutes}:${seconds
          .toString()
          .padStart(2, "0")}`
      );

    }, 1000);

    return () => clearInterval(interval);

  }, [reservation]);

  async function fetchReservation() {
    try {

      const response = await fetch(
        `/api/reservations/${params.id as string}`
      );

      const data = await response.json();

      setReservation(data);

    } catch (error) {
      console.error(
        "Failed to fetch reservation"
      );
    }
  }

  async function confirmReservation() {
    try {

      const response = await fetch(
        `/api/reservations/${params.id as string}/confirm`,
        {
          method: "POST",
        }
      );

      if (response.status === 410) {
        toast.error("Reservation expired");
        return;
      }

      toast.success("Purchase confirmed");

      router.push("/");
      router.refresh();

    } catch (error) {
      console.error("Confirmation failed");
    }
  }

  async function cancelReservation() {
    try {

      await fetch(
        `/api/reservations/${params.id as string}/release`,
        {
          method: "POST",
        }
      );

      toast.success("Reservation cancelled");

      router.push("/");
      router.refresh();

    } catch (error) {
      console.error("Cancellation failed");
    }
  }

  if (!reservation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#A3B18A] text-3xl font-bold text-black">
        Loading reservation...
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#A3B18A] p-10">

      <div className="w-full max-w-2xl rounded-3xl bg-[#DAD7CD] p-10 shadow-2xl">

        <h1 className="mb-8 text-5xl font-bold text-black">
          Reservation Details
        </h1>

        <div className="space-y-5 text-xl">
          <p className="text-black">
            <span className="font-bold">
             Product:
            </span>{" "}
            {reservation.inventory.product.name}
          </p>
          <p className="text-black">
            <span className="font-bold">
              Reservation ID:
            </span>{" "}
            {reservation.id}
          </p>

          <p className="text-black">
            <span className="font-bold">
              Quantity:
            </span>{" "}
            {reservation.quantity}
          </p>

          <p className="text-black">
            <span className="font-bold">
              Status:
            </span>{" "}
            {reservation.status}
          </p>

          <p className="text-3xl font-bold text-[#588157]">
            Time Left: {timeLeft}
          </p>

        </div>

        <div className="mt-10 flex gap-6">

          <button
            onClick={confirmReservation}
            className="flex-1 rounded-2xl bg-black py-4 text-xl font-semibold text-white transition duration-300 hover:bg-[#344E41]"
          >
            Confirm Purchase
          </button>

          <button
            onClick={cancelReservation}
            className="flex-1 rounded-2xl bg-[#BC4749] py-4 text-xl font-semibold text-white transition duration-300 hover:bg-[#A52A2A]"
          >
            Cancel
          </button>

        </div>

      </div>

    </main>
  );
}