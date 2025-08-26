"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { logout } from "@/lib/auth";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white shadow-sm" style={{ backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
      <div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px20"
        style={{ padding: '10px 30px' }}
      >
        <div className="flex" style={{ justifyContent: 'space-between'}}>
          <div className="flex justify-between" >
            <Link href="/" className="flex items-center" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Image
                src="/logo.png"
                alt="Job Board Logo"
                width={40}
                height={40}
                className="h-8 w-auto"
              />
              <span className="ml-2 text-xl font-semibold text-gray-900" style={{ color: 'black'}}>
                Job Board
              </span>
            </Link>
          </div>

          <div 
            className="flex items-center space-x-4"
            style={{ display: 'flex', alignItems: 'center', gap: '25px' }}
          >
            <Link
              href="/jobs"
              className="hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              style={{ color: 'black' }}
            >
              Browse Jobs
            </Link>
            {session ? (
              <>
                <Link
                  href="/jobs/post"
                  className="hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  style={{ color: 'black'}}
                >
                  Post a Job
                </Link>
                <Link
                  href="/dashboard"
                  className="hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  style={{ color: 'black'}}
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  style={{ color: 'black'}}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/auth/signin"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                style={{ color: 'black'}}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}