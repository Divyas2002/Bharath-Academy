
"use client";

import Link from "next/link";
import { Menu, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { useAuth } from "@/hooks/use-auth";
import { UserNav } from "./user-nav";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function NavLinks() {
  const navLinks = [
    { href: "#", label: "Online Courses", dropdown: true },
    { href: "#", label: "Free study material", dropdown: true },
    { href: "#", label: "Our Results", dropdown: false },
    { href: "#", label: "One to One Clases", dropdown: false },
  ];

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="text-sm font-medium text-orange-600 border-orange-600 hover:bg-orange-50 hover:text-orange-700">
            Offline Courses <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Course 1</DropdownMenuItem>
          <DropdownMenuItem>Course 2</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {navLinks.map((link) =>
        link.dropdown ? (
          <DropdownMenu key={link.label}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-sm font-medium">
                {link.label} <ChevronDown className="w-4 h-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>{link.label} Item 1</DropdownMenuItem>
              <DropdownMenuItem>{link.label} Item 2</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link
            key={link.label}
            href={link.href}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        )
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="text-sm font-medium">
            More <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>More Item 1</DropdownMenuItem>
          <DropdownMenuItem>More Item 2</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

export default function Header() {
  const { user, isLoading } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container flex items-center justify-between h-20">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2 mr-2">
            <Logo />
          </Link>
          <nav className="items-center hidden gap-4 lg:flex">
            <NavLinks />
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="items-center hidden gap-2 text-sm md:flex">
             <div className="p-2 bg-gray-100 rounded-full">
                <Phone className="w-4 h-4 text-gray-700" />
             </div>
             <div>
                <p className="font-medium text-gray-600">Talk to our experts</p>
                <p className="font-bold">+91 72000 30307</p>
             </div>
          </div>
          <div className="flex items-center gap-2">
            {isLoading ? null : user ? (
              <UserNav />
            ) : (
              <Button asChild variant="outline">
                <Link href="/login">Sign in</Link>
              </Button>
            )}
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="mb-6">
                <Logo />
              </Link>
              <nav className="flex flex-col gap-4">
                <NavLinks />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
