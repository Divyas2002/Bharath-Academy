import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export default function Footer() {
  const companyLinks = [
    { href: "#", label: "About us" },
    { href: "#", label: "Contact us" },
    { href: "#", label: "Vedantu Blog" },
    { href: "#", label: "News" },
    { href: "#", label: "Child safety" },
    { href: "#", label: "Why Vedantu" },
    { href: "#", label: "Our results" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Help india learn" },
  ];

  const otherLinks = [
    { href: "#", label: "Free live classes" },
    { href: "#", label: "Why teach with Vedantu" },
    { href: "#", label: "Try WAVE" },
    { href: "#", label: "Try Whiteboard" },
    { href: "#", label: "Vedantu improvement promise" },
    { href: "#", label: "VOLT" },
    { href: "#", label: "Micro courses" },
    { href: "#", label: "Maharastra Board" },
    { href: "#", label: "Benefits" },
    { href: "#", label: "Engineering Blog" },
  ];

  const coursesLinks = [
    { href: "#", label: "CBSE Tuitions" },
    { href: "#", label: "ICSE Tuitions" },
    { href: "#", label: "JEE (Main & Advanced)" },
    { href: "#", label: "NEET" },
    { href: "#", label: "Eklavya JEE" },
    { href: "#", label: "Eklavya NEET" },
    { href: "#", label: "Computer Science" },
  ];
  
  const superKidsLinks = [
      { href: "#", label: "English Superstar for kids" },
      { href: "#", label: "Spoken English" },
  ]

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
                <div>
                    <h3 className="font-bold mb-2">Get link in sms to download the app</h3>
                    <div className="flex gap-2">
                        <Input type="tel" placeholder="Enter mobile number" className="bg-white max-w-xs" />
                        <Button>Get the link</Button>
                    </div>
                </div>
                <Link href="#">
                    <Image src="https://placehold.co/180x53.png" data-ai-hint="google play" alt="Get it on Google Play" width={180} height={53} />
                </Link>
                <div className="bg-white rounded-lg p-4 flex items-center gap-4 text-card-foreground shadow-md">
                    <div className="flex-1">
                        <p className="font-semibold">Know more about our courses. Book a free counselling session.</p>
                        <Button size="sm" className="mt-2 bg-red-500 hover:bg-red-600 text-white">Speak to an expert</Button>
                    </div>
                    <Image src="/newsletter-icon.png" alt="Newsletter Icon" width={80} height={80} className="rounded-full" />
                </div>
                <div className="space-y-2 text-sm">
                    <p className="font-bold">TOLL FREE: 1800-120-456-456</p>
                    <p className="flex items-center gap-2"><Phone className="w-4 h-4"/> 91 988-660-2456 (9 AM to 9:30 PM on all days)</p>
                    <p className="flex items-center gap-2"><Mail className="w-4 h-4"/> vcare@vedantu.com</p>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-8">
                <div>
                  <h3 className="font-bold mb-4 font-headline">Company</h3>
                  <ul className="space-y-2 text-sm">
                    {companyLinks.map(link => (
                        <li key={link.label}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4 font-headline">Other Links</h3>
                  <ul className="space-y-2 text-sm">
                    {otherLinks.map(link => (
                        <li key={link.label}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-8">
                    <div>
                      <h3 className="font-bold mb-4 font-headline">Courses</h3>
                      <ul className="space-y-2 text-sm">
                        {coursesLinks.map(link => (
                            <li key={link.label}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-bold mb-4 font-headline">Vedantu Super Kids</h3>
                      <ul className="space-y-2 text-sm">
                        {superKidsLinks.map(link => (
                            <li key={link.label}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
