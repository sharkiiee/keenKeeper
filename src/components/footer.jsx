import React from "react";
import Container from "./Container";

const Footer = () => {
  const socialLinks = [
    { href: "#", label: "Instagram", image: "/instagram.webp" },
    { href: "#", label: "Facebook", image: "/facebook.webp" },
    { href: "#", label: "Twitter", image: "/twitter.webp" },
  ];

  return (
    <footer className="bg-[#244D3F] px-5 pb-4 pt-10 text-[#ecf3f0] sm:pt-14">
      <Container className="text-center">
        <img
          src="/logo-xl.webp"
          alt="KeenKeeper"
          className="mx-auto block w-[clamp(180px,23vw,300px)] max-w-full"
        />

        <p className="mx-auto mt-4 max-w-190 font-light text-[0.8rem] text-[#cfdbd5]">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>

        <div className="mt-6">
          <p className="m-0 font-medium">Social Links</p>
          <div className="mt-3 flex justify-center gap-2">
            {socialLinks.map(({ href, label, image }) => (
              <a
                key={label}
                href={href}
                className="inline-flex items-center justify-center no-underline"
                aria-label={label}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={image}
                  alt={label}
                  className="h-6 w-6 object-contain"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 border-t border-[#355f50] pt-4 sm:justify-between font-light">
          <p className="m-0 text-[0.74rem] text-[#b9c9c2]">
            &copy; 2026 KeenKeeper. All rights reserved.
          </p>

          <div className="inline-flex flex-wrap gap-5">
            <a
              href="#"
              className="text-[0.74rem] text-[#c6d5cf] no-underline hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[0.74rem] text-[#c6d5cf] no-underline hover:text-white"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-[0.74rem] text-[#c6d5cf] no-underline hover:text-white"
            >
              Cookies
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
