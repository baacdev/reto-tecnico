"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, User, Mail, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

const ThankYouPage = () => {
  interface UserData {
    name: string;
    email: string;
    timestamp: string;
  }

  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const signupData = localStorage.getItem("signupData");
    if (signupData) {
      setUserData(JSON.parse(signupData));
    }
  }, []);

  interface UserData {
    name: string;
    email: string;
    timestamp: string;
  }

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!userData) {
    return (
      <div className="min-h-screen">
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            <div className="max-w-md mx-auto text-center">
              <p className="text-gray-600">Loading...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-lg mx-auto">
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Bienvenido a bordo!
              </h1>
              <p className="text-gray-600">
                Tu cuenta se ha creado correctamente. A continuación te
                mostramos un resumen de tu registro:
              </p>
            </motion.div>
            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Detalles del registro
              </h2>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">Nombre completo</p>
                    <p className="font-medium text-gray-900">{userData.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      Dirección de correo electrónico
                    </p>
                    <p className="font-medium text-gray-900">
                      {userData.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      Fecha de inscripción
                    </p>
                    <p className="font-medium text-gray-900">
                      {formatDate(userData.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-lg font-normal text-gray-900">
                Los datos fueron guardados en el local storage
              </h2>
            </motion.div>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.div
                className="flex-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/"
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 group"
                >
                  <span>Go to Homepage</span>
                  <motion.div className="group-hover:translate-x-1 transition-transform duration-200">
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ThankYouPage;
