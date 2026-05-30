import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import { navbarStyles } from "../assets/dummyStyles";

import img1 from "../assets/logo.png";

import { useNavigate } from "react-router-dom";

import {
  ChevronDown,
  User,
  LogOut,
} from "lucide-react";

import axios from "axios";

const BASE_URL =
  "https://expense-tracker-api-y9ly.onrender.com/api";

const Navbar = ({
  user: propUser,
  onLogout,
}) => {

  const navigate = useNavigate();

  const menuRef = useRef();

  const [menu, setMenuOpen] =
    useState(false);

  const [user, setUser] =
    useState(
      propUser || {
        name: "",
        email: "",
      }
    );

  // fetch user data
  useEffect(() => {

    const fetchUserData =
      async () => {

        try {

          const token =
            localStorage.getItem("token");

          if (!token) return;

          const response =
            await axios.get(
              `${BASE_URL}/user/me`,
              {
                headers: {
                  authorization:
                    `Bearer ${token}`,
                },
              }
            );

          const userData =
            response.data.user ||
            response.data;

          setUser(userData);

        } catch (error) {

          console.error(
            "failed to load profile",
            error
          );
        }
      };

    if (!propUser) {
      fetchUserData();
    }

  }, [propUser]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {

    if (onLogout) {
      onLogout();
    }

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <header className={navbarStyles.header}>
      <div className={navbarStyles.container}>

        {/* logo */}
        <div
          onClick={() => navigate("/")}
          className={
            navbarStyles.logoContainer
          }
        >
          <div
            className={
              navbarStyles.logoImage
            }
          >
            <img
              src={img1}
              alt="logo"
            />
          </div>

          <span
            className={
              navbarStyles.logoText
            }
          >
            Expense Tracker
          </span>
        </div>

        {/* user */}
        {user && (
          <div
            className={
              navbarStyles.userContainer
            }
            ref={menuRef}
          >
            <button
              onClick={toggleMenu}
              className={
                navbarStyles.userButton
              }
            >
              <div className="relative">

                <div
                  className={
                    navbarStyles.userAvatar
                  }
                >
                  {
                    user?.name?.[0]
                      ?.toUpperCase() || "U"
                  }
                </div>

                <div
                  className={
                    navbarStyles.statusIndicator
                  }
                ></div>

              </div>

              <div
                className={
                  navbarStyles.userTextContainer
                }
              >
                <p
                  className={
                    navbarStyles.userName
                  }
                >
                  {user?.name || "User"}
                </p>

                <p
                  className={
                    navbarStyles.userEmail
                  }
                >
                  {
                    user?.email ||
                    "user@expensetracker.com"
                  }
                </p>
              </div>

              <ChevronDown
                className={
                  navbarStyles.chevronIcon(
                    menu
                  )
                }
              />

            </button>

            {/* dropdown */}
            {menu && (
              <div
                className={
                  navbarStyles.dropdownMenu
                }
              >

                <div
                  className={
                    navbarStyles.dropdownHeader
                  }
                >

                  <div className="flex items-center gap-3">

                    <div
                      className={
                        navbarStyles.userAvatar
                      }
                    >
                      {
                        user?.name?.[0]
                          ?.toUpperCase() ||
                        "U"
                      }
                    </div>

                    <div>

                      <div
                        className={
                          navbarStyles.dropdownAvatarName
                        }
                      >
                        {user?.name || "User"}
                      </div>

                      <div
                        className={
                          navbarStyles.dropdownAvatarEmail
                        }
                      >
                        {
                          user?.email ||
                          "user@expensetracker.com"
                        }
                      </div>

                    </div>

                  </div>

                </div>

                <div
                  className={
                    navbarStyles.menuItemContainer
                  }
                >

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile");
                    }}
                    className={
                      navbarStyles.menuItem
                    }
                  >

                    <User className="w-4 h-4" />

                    <span>
                      My Profile
                    </span>

                  </button>

                </div>

                <div
                  className={
                    navbarStyles.menuItemContainer
                  }
                >

                  <button
                    onClick={handleLogout}
                    className={
                      navbarStyles.menuItem
                    }
                  >

                    <LogOut className="w-4 h-4" />

                    <span>
                      Log Out
                    </span>

                  </button>

                </div>

              </div>
            )}

          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;