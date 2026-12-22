import { Link, useNavigate } from "react-router-dom";
import { MoveLeft, MoveRight } from "lucide-react";
import whiteLogo from "../assets/whiteLogo.png";
import Button from "../Components/Button";
import Input from "../Components/Input";
import { useState } from "react";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "/api/v1/login",
        {
          user: {
            email: email,
            password: password,
          },
        },
        {
          withCredentials: true,
        },
      );
      console.log(response);
      alert("Login successful");
      navigate("/dashboard");

      setEmail("");
      setPassword("");
    } catch (err) {
      console.log(err);
      alert("Login failed!, Please check your credentials!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen">
      <aside className="hidden w-[40%] shrink-0 bg-[#126B82] p-8 text-white md:flex md:flex-col md:justify-between">
        <Link
          to="/"
          className="cursor-pointer transition-all duration-300 hover:translate-y-1"
        >
          <img src={whiteLogo} alt="Clinix" className="h-auto w-28" />
        </Link>

        <div className="max-w-md">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] font-manrope">
            CARE, CONNECTED
          </p>
          <h1 className="text-6xl leading-tight font-manrope font-bold">
            A healthier you starts{" "}
            <span className="font-normal font-playfair">here.</span>
          </h1>
          <p className="mt-4 leading-6 text-white/80">
            One simple place to stay connected to your care team and health
            journey.
          </p>
          <p className="mt-6 text-2xl ">
            |
            <span className="ml-2 text-sm leading-6 text-white/80 font-playfair">
              “The best care begins with listening.”
            </span>
          </p>
        </div>

        <p className="text-sm text-white/70">© 2026 Clinix Hospital</p>
      </aside>

      <section className="flex flex-1 items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#126B82] cursor-pointer transition-all duration-300 hover:translate-y-1"
          >
            <MoveLeft className="h-4 w-4" />
            Back to home
          </Link>

          <p className="text-xs font-semibold tracking-[0.18em] text-gray-500">
            PATIENT REGISTRATION
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-gray-900">
            Create your patient account
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Join Clinix to book appointments and manage your care.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block text-sm font-medium text-gray-700">
              Full name
              <Input
                name="email"
                value={email}
                required={true}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your full name"
                variant="email"
                className="mt-2 w-full"
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Email address
              <Input
                name="email"
                value={email}
                required={true}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="anisha.rai@clinix.org"
                variant="email"
                className="mt-2 w-full"
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Phone number
              <Input
                name="Phone number"
                value={email}
                required={true}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="+977 98X XXX XXXX"
                variant="email"
                className="mt-2 w-full"
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Address
              <Input
                name="email"
                value={email}
                required={true}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Street, city"
                variant="email"
                className="mt-2 w-full"
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Password
              <div className="relative flex items-center justify-center">
                <Input
                  name="password"
                  value={password}
                  required={true}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  variant={showLoginPassword ? "text" : "password"}
                  className="mt-2 w-full"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((visible) => !visible)}
                  aria-label={
                    showLoginPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
                >
                  {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Confirm Password
              <div className="relative flex items-center justify-center">
                <Input
                  name="password"
                  value={password}
                  required={true}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Confirm your password"
                  variant={showLoginPassword ? "text" : "password"}
                  className="mt-2 w-full"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((visible) => !visible)}
                  aria-label={
                    showLoginPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
                >
                  {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </label>

            <Button
              type="submit"
              className="flex w-full items-center justify-center gap-2"
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create patient account <MoveRight className="h-4 w-4" />
                </>
              )}
            </Button>
            <Link
              to="/login"
              className="flex text-center cursor-pointer transition-all duration-300 hover:translate-y-1"
            >
              <p className="text-sm text-gray-500 mr-2">
                Already have an account?{" "}
              </p>
              <span className=" text-sm text-[#126B82]">Log in</span>
            </Link>
          </form>
        </div>
      </section>
    </main>
  );
}

export default SignUp;
