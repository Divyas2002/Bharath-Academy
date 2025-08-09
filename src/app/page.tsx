

"use client"
import { GraduationCap, Sparkles, BookOpen, ChevronRight, ChevronLeft, Tv, Book, Brain, Users, FileQuestion, MessageSquare, X, Sun, Calculator, Code, Languages, Rocket, Award, BookCopy, MonitorPlay, Phone, MessageCircle, CheckCircle2, ShoppingCart as ShoppingCartIcon, Hourglass, Check, ClipboardList, PenTool, HelpCircle, Library, UserCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import React, { useState, useEffect } from 'react';

function CourseFinderDialog() {
  const cbseClasses = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
  const samacheerClasses = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
  
  return (
    <DialogContent className="sm:max-w-3xl">
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold font-headline text-center">OFFLINE TIME TABLE</DialogTitle>
      </DialogHeader>
      <div className="py-4 space-y-6">
        <div>
            <h3 className="font-semibold mb-3 text-lg">CBSE</h3>
            <div className="flex flex-wrap gap-3">
                {cbseClasses.map((option) => (
                    <Button key={option} variant="outline" className="rounded-full">
                        {option}
                    </Button>
                ))}
            </div>
        </div>
        <div>
            <h3 className="font-semibold mb-3 text-lg">SAMACHEER</h3>
            <div className="flex flex-wrap gap-3">
                {samacheerClasses.map((option) => (
                    <Button key={option} variant="outline" className="rounded-full">
                        {option}
                    </Button>
                ))}
            </div>
        </div>
      </div>
    </DialogContent>
  );
}

function CompetitiveExamsDialog() {
    const classOptions = ["Repeater", "Class 12", "Class 11"];
    return (
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle className="text-xl font-bold font-headline text-left">Which class are you preparing for?</DialogTitle>
            </DialogHeader>
            <div className="py-2 space-y-3">
                {classOptions.map((option) => (
                    <Button key={option} variant="outline" className="w-full justify-between">
                        {option}
                        <ChevronRight className="w-4 h-4" />
                    </Button>
                ))}
            </div>
        </DialogContent>
    )
}

function HomePageContent() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  
  const [activeClass, setActiveClass] = useState('Class 12 pass');
  const [activeResultTab, setActiveResultTab] = useState('All');

  useEffect(() => {
    if (!api) {
      return
    }
 
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: 'Personalized Learning Paths',
      description: 'Our AI analyzes your progress to create a unique learning journey just for you.',
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-primary" />,
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with our comprehensive and up-to-date curriculum.',
    },
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: 'Interactive Quizzes & Assignments',
      description: 'Solidify your knowledge with hands-on exercises and instant feedback.',
    },
  ];

  const popularCourses = [
    { title: 'Daily Interactive Class', icon: <ClipboardList className="w-8 h-8" />, color: 'bg-purple-100 text-purple-600' },
    { title: 'Unit Test, full test, Practice work Sheet', icon: <PenTool className="w-8 h-8" />, color: 'bg-orange-100 text-orange-600' },
    { title: 'Instant Doubt Solving Session', icon: <HelpCircle className="w-8 h-8" />, color: 'bg-green-100 text-green-600' },
    { title: 'Printed Study material', icon: <Library className="w-8 h-8" />, color: 'bg-pink-100 text-pink-600' },
    { title: 'Personalised Mentor support', icon: <UserCheck className="w-8 h-8" />, color: 'bg-yellow-100 text-yellow-600' },
  ];

  const heroSlides = [
    {
      image: "/slider1.jpg",
      imageHint: "hero image"
    },
    {
      image: "/slider2.jpg",
      imageHint: "modern classroom"
    },
    {
      image: "/Trichy.jpeg",
      imageHint: "cityscape"
    }
  ]

  const exploreCourses = [
      {
        classRange: 'Class 1 - 5',
        title: 'Courses for Kids',
        features: [
          "School tuition",
          "1:5 ratio Teachers & Students",
          "Handwriting Improvement",
          "Phonics based Training",
          "Fun and engaging learning every day"
      ],
        image: '/member-1.png',
        imageHint: 'female teacher',
        bgColor: 'bg-blue-50'
      },
      {
        classRange: 'Class 6 - 8',
        title: "Courses for Kids",
    features: [
      "1:10 ratio",
      "CBSE Board",
      "ICSE Board",
      "Samacheer",
      "NEET / JEE Foundation",
      "One to one Session",
      "Parent Teachers Meeting"
    ],
        image: '/member-2.png',
        imageHint: 'male teacher',
        bgColor: 'bg-purple-50'
      },
      {
        classRange: 'Class 3 - 13',
        title: 'Courses for Kids',
        features: [
          "1:25 ratio",
          "CBSE Board",
          "ICSE Board",
          "Samacheer",
          "One to one Session",
          "Test Series",
          "Online Class",
          "Parent Teachers Meeting"
        ],
        image: '/member-3.png',
        imageHint: 'competitive exam prep',
        bgColor: 'bg-yellow-50'
      }
  ]
  
  const kidsCourses = [
    {
      classRange: "Class 1 - 6",
      title: "Spoken English Program",
      description: "Master fluency in English speaking",
      icon: <Sun className="w-10 h-10 p-2 rounded-full bg-yellow-200 text-yellow-600" />,
      color: "bg-red-50",
      badge: "NEW"
    },
    {
      classRange: "LKG - 5",
      title: "Learn English",
      description: "Level based holistic English Program",
      icon: <div className="p-2 rounded-full bg-blue-200 text-blue-600 flex items-center justify-center w-10 h-10"><span className="font-bold text-lg">Aa</span></div>,
      color: "bg-yellow-50",
    },
    {
      classRange: "Class 1 to 5",
      title: "Learn math",
      description: "Turn your child into a Math wizard",
      icon: <Calculator className="w-10 h-10 p-2 rounded-full bg-green-200 text-green-600" />,
      color: "bg-blue-50",
    },
    {
      classRange: "Class 1 - 8",
      title: "Coding classes",
      description: "Learn to build apps and games, be future ready",
      icon: <Code className="w-10 h-10 p-2 rounded-full bg-purple-200 text-purple-600" />,
      color: "bg-purple-50",
    },
  ];

  const tutoringCards = [
    {
      icon: <MonitorPlay className="w-8 h-8 text-orange-500" />,
      title: "Ace your CBSE/ICSE results!",
      description: "Highest personal attention, One teacher One student",
      price: "888",
    },
    {
      icon: <Award className="w-8 h-8 text-orange-500" />,
      title: "Your best bet to JEE / NEET!",
      description: "Individual Attention, Maximum Results! One teacher One student",
      price: "1,049",
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-orange-500" />,
      title: "Get tailored learning for IB & IGCSE board!",
      description: "Your path to Academic Excellence!",
      price: "1,249",
    },
    {
      icon: <BookCopy className="w-8 h-8 text-orange-500" />,
      title: "Learn Java & Python with Vedantu!",
      description: "From Good to Great: Improve skills!",
      price: "999",
    },
  ];

  const whatsNewSlides = [
    {
      title: 'Revise Smarter with Quick Revision JEE Cards',
      features: [
        'Cover All Major JEE Topics',
        'Perfect for Last Minute Revision',
        'Tips & Tricks to Tackle Complex Problems',
      ],
      image: 'https://placehold.co/400x150.png',
      imageHint: 'JEE revision cards',
    },
    {
      title: "India's Most Preferred Book For JEE Advanced",
      subtitle: 'Vedantu Rank Accelerator Books',
      features: [
        '2000+ Problems with Solutions',
        'Created by Vedantu Eklavya Team',
        'Concise Theory with JEE Advanced Questions',
      ],
      image: 'https://placehold.co/400x150.png',
      imageHint: 'JEE advanced books',
    },
     {
      title: 'NEET Rank Booster Course',
      features: [
        'Comprehensive Syllabus Coverage',
        'Mock Tests and Practice Papers',
        'Doubt Solving Sessions',
      ],
      image: 'https://placehold.co/400x150.png',
      imageHint: 'NEET course material',
    },
  ];

  const offeringsClasses = [
    'Class 12 pass', 'Class 12', 'Class 11', 'Class 10', 'Class 9', 'Class 8', 'Class 7', 'Class 6', 'Class 1 - 5', { name: 'LKG - UKG', new: true }
  ];

  const studyMaterialsData: Record<string, { imageHint: string; alt: string; }[]> = {
    'Class 12 pass': [
      { imageHint: "JEE exam prep", alt: "JEE study material" },
      { imageHint: "NEET exam prep", alt: "NEET study material" },
      { imageHint: "CBSE exam prep", alt: "CBSE study material" },
      { imageHint: "ICSE exam prep", alt: "ICSE study material" },
    ],
    'Class 12': [
      { imageHint: "physics textbook", alt: "Physics Class 12" },
      { imageHint: "chemistry lab", alt: "Chemistry Class 12" },
      { imageHint: "math formulas", alt: "Maths Class 12" },
      { imageHint: "biology microscope", alt: "Biology Class 12" },
    ],
    'Class 11': [
      { imageHint: "physics experiment", alt: "Physics Class 11" },
      { imageHint: "chemistry beakers", alt: "Chemistry Class 11" },
      { imageHint: "algebra equations", alt: "Maths Class 11" },
      { imageHint: "botany illustration", alt: "Biology Class 11" },
    ],
    'Class 10': [
      { imageHint: "science textbook", alt: "Science Class 10" },
      { imageHint: "social studies map", alt: "Social Studies Class 10" },
      { imageHint: "geometry diagrams", alt: "Maths Class 10" },
      { imageHint: "english literature book", alt: "English Class 10" },
    ],
    'Class 9': [
      { imageHint: "science lab", alt: "Science Class 9" },
      { imageHint: "history timeline", alt: "Social Studies Class 9" },
      { imageHint: "algebra problems", alt: "Maths Class 9" },
      { imageHint: "grammar workbook", alt: "English Class 9" },
    ],
    // Add other classes here
  };

  const studyMaterials = studyMaterialsData[activeClass] || studyMaterialsData['Class 12 pass'];

  const bestSellingProducts = [
    {
      title: 'Vedantu Tatva Pro CBSE Class 10 book set- 4 subjects',
      originalPrice: '1559.00',
      salePrice: '1199.00',
      image: { hint: 'book set', alt: 'CBSE class 10 books' },
    },
    {
      title: 'Vedantu Tatva Pro Question Bank Book CBSE Class 9 Set of 4 Books | Mathematics, Physics,...',
      originalPrice: '2079.00',
      salePrice: '1599.00',
      image: { hint: 'question bank', alt: 'CBSE class 9 question bank' },
    },
    {
      title: 'Vedantu ICSE Class 7 Tatva Practice Books Set Of 4 | Physics, Chemistry, Mathematics, Biolog...',
      originalPrice: '1999.00',
      salePrice: '1499.00',
      image: { hint: 'practice books', alt: 'ICSE class 7 practice books' },
    },
    {
      title: 'Vedantu JEE Tatva Physics, Chemistry | Set Of 11 Volumes',
      originalPrice: '3379.00',
      salePrice: '2499.00',
      image: { hint: 'book stack', alt: 'JEE books' },
    },
    {
      title: 'Vedantu NEET Tatva Pro Question Bank | Set of 12 Volumes',
      originalPrice: '4500.00',
      salePrice: '3599.00',
      image: { hint: 'book set', alt: 'NEET question bank' },
    },
  ];

  const resultTabs = ['All', 'IIT JEE', 'NEET', '10th Board', '12th Board', 'NTSE', 'Olympiad'];

  const resultsByTab: Record<string, { imageHint: string; alt: string }[]> = {
    'All': [
      { imageHint: "student achievements board", alt: "All Student Results" },
      { imageHint: "group of students celebrating", alt: "Overall Achievements" },
    ],
    'IIT JEE': [
      { imageHint: "IIT campus", alt: "IIT JEE Toppers" },
      { imageHint: "student receiving award", alt: "JEE Advanced Rankers" },
    ],
    'NEET': [
      { imageHint: "medical students", alt: "NEET Top Scorers" },
      { imageHint: "doctor with stethoscope", alt: "Future Doctors" },
    ],
    '10th Board': [
      { imageHint: "students with report cards", alt: "10th Board High Achievers" },
      { imageHint: "school building", alt: "Board Exam Success Stories" },
    ],
    '12th Board': [
      { imageHint: "graduation ceremony", alt: "12th Board Toppers" },
      { imageHint: "students tossing caps", alt: "Senior Board Results" },
    ],
    'NTSE': [
      { imageHint: "scholarship certificate", alt: "NTSE Scholars" },
      { imageHint: "students in library", alt: "NTSE Achievers" },
    ],
    'Olympiad': [
      { imageHint: "gold medal", alt: "Olympiad Winners" },
      { imageHint: "science competition", alt: "Olympiad Champions" },
    ],
  };

  const currentResults = resultsByTab[activeResultTab] || resultsByTab['All'];

  const teacherFeatures = [
    {
      icon: <GraduationCap className="w-10 h-10 text-purple-500" />,
      text: 'From Top-tier colleges with many years of experience',
    },
    {
      icon: <BookOpen className="w-10 h-10 text-orange-500" />,
      text: 'Specially-trained teachers to bring out the best in every student.',
    },
    {
      icon: <Hourglass className="w-10 h-10 text-green-500" />,
      text: 'Teaching experience of over 4.5 crore hours to 10 lakh students in 1000+ cities in 57 countries.',
    },
  ];

  const teachers = [
    {
      name: 'Shimon',
      role: 'Math Master teacher',
      college: 'IIT Madras',
      experience: '7+ years exp',
      imageHint: 'male teacher portrait',
    },
    {
      name: 'Pahul',
      role: 'Chemistry master teacher',
      college: 'IIT Bombay',
      experience: '10+ years exp',
      imageHint: 'teacher with turban',
    },
    {
      name: 'Harsh Priyam',
      role: 'Math master teacher',
      college: 'BIT Durg',
      experience: '9+ years exp',
      imageHint: 'teacher with glasses',
    },
    {
      name: 'Shreyas',
      role: 'Physics master teacher',
      college: 'NIT Nagpur',
      experience: '12+ years exp',
      imageHint: 'young male teacher',
    },
    {
      name: 'Ananya',
      role: 'Biology Master teacher',
      college: 'AIIMS Delhi',
      experience: '8+ years exp',
      imageHint: 'female teacher portrait',
    },
  ];


  return (
    <Dialog>
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1">
          <section className="w-full relative">
              <Carousel setApi={setApi}
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {heroSlides.map((slide, index) => (
                    <CarouselItem key={index}>
                      <div className="relative h-[500px]">
                        <Image
                          src={slide.image}
                          alt={slide.imageHint}
                          width={1920}
                          height={500}
                          data-ai-hint={slide.imageHint}
                          className="w-full h-full object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {Array.from({ length: count }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => api?.scrollTo(i)}
                      className={`w-3 h-3 rounded-full ${i + 1 === current ? 'bg-white' : 'bg-white/50'}`}
                    />
                  ))}
              </div>
          </section>

          <section className="w-full py-12">
            <div className="container px-4 md:px-6">
              <Card className="shadow-lg p-6">
                  <CardContent className="p-0">
                      <Carousel opts={{ align: "start", loop: true }}>
                        <CarouselContent>
                          {popularCourses.map((course, index) => (
                            <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                                  <div className={`flex flex-col items-center justify-center p-4 rounded-lg ${course.color} h-32 cursor-pointer`}>
                                      {course.icon}
                                      <p className="text-sm font-semibold text-center mt-2">{course.title}</p>
                                  </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
                      </Carousel>
                  </CardContent>
              </Card>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32">
              <div className="container px-4 md:px-6">
                  <div className="space-y-2 mb-12">
                      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                          Explore courses <span className="text-muted-foreground">(Class 3 - 13)</span>
                      </h2>
                  </div>
                  <Dialog>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {exploreCourses.map((course) => (
                          <Card key={course.classRange} className={`overflow-hidden ${course.bgColor} relative flex flex-col`}>
                              <div className="flex-grow">
                                  <Dialog>
                                      <CardContent className="p-6 pb-4 relative z-10">
                                          <p className="font-bold text-blue-600">{course.classRange}</p>
                                          <h3 className="text-2xl font-bold font-headline mt-2 mb-4">{course.title}</h3>
                                          
                                          {course.tags && <div className="flex flex-wrap gap-2">
                                              {course.tags.map(tag => (
                                                <DialogTrigger asChild key={tag}>
                                                  <Badge variant="outline" className="small-btn bg-white border-orange-300 text-orange-600 cursor-pointer">
                                                      {tag}
                                                      {tag === 'Summer Camp' && <span className="ml-2 bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded-sm">NEW</span>}
                                                  </Badge>
                                                </DialogTrigger>
                                              ))}
                                          </div>}
                                          {course.features && <div className="space-y-2">
                                              {course.features.map(feature => (
                                                  <div key={feature} className="flex items-center text-sm">
                                                      <Check className="w-4 h-4 mr-2 text-green-500" />
                                                      <span>{feature}</span>
                                                  </div>
                                              ))}
                                          </div>}

                                      </CardContent>
                                      <CompetitiveExamsDialog />
                                  </Dialog>
                              </div>

                              <Dialog>
                                  <div className="p-6 pt-0 z-10 mt-auto">
                                      <DialogTrigger asChild>
                                        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">Explore Offline Time Table</Button>
                                      </DialogTrigger>
                                  </div>
                                  <CourseFinderDialog />
                              </Dialog>

                              <Image
                                  src={course.image}
                                  alt={course.title}
                                  width={300}
                                  height={400}
                                  data-ai-hint={course.imageHint}
                                  className={`absolute right-0 bottom-0 object-contain z-0 ${
                                      course.title === 'Competitive Exams'
                                          ? 'w-3/4 h-3/4'
                                          : 'w-3/4 h-auto'
                                  }`}
                              />
                          </Card>
                        ))}
                    </div>
                  </Dialog>
              </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                   <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline relative inline-block">
                      Courses for <span className="relative">kids<svg width="68" height="12" viewBox="0 0 68 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-2 left-0"><path d="M1.33325 9.25C13.4166 6.08333 33.5 1.66667 66.6666 1.66667" stroke="#FFD100" strokeWidth="3" strokeLinecap="round"/></svg></span>
                   </h2>
                   <div className="grid sm:grid-cols-2 gap-6 pt-4">
                      {kidsCourses.map((course) => (
                        <Card key={course.title} className={`${course.color} shadow-lg relative overflow-hidden`}>
                           {course.badge && <Badge className="absolute top-2 right-2 bg-red-500 text-white">{course.badge}</Badge>}
                           <CardContent className="p-6">
                              {course.icon}
                              <p className="text-sm font-semibold text-gray-600 mt-4">{course.classRange}</p>
                              <h3 className="text-lg font-bold font-headline mt-1">{course.title}</h3>
                              <p className="text-sm text-muted-foreground mt-2">{course.description}</p>
                              <Button className="mt-4 bg-gray-800 text-white hover:bg-gray-900">Explore</Button>
                           </CardContent>
                        </Card>
                      ))}
                   </div>
                </div>
                <div className="relative hidden lg:block">
                  <Image src="/super-kid.webp" alt="Super kid learning" width={500} height={550} data-ai-hint="super kid" className="rounded-lg mx-auto" />
                  <div className="absolute top-10 right-0 bg-white p-2 rounded-full shadow-lg">
                    <Languages className="w-8 h-8 text-purple-500" />
                  </div>
                  <div className="absolute top-1/3 -right-5 bg-white p-3 rounded-full shadow-lg">
                    <Rocket className="w-10 h-10 text-orange-500" />
                  </div>
                   <div className="absolute bottom-1/4 -left-5 bg-white p-3 rounded-full shadow-lg">
                    <Code className="w-10 h-10 text-blue-500" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32 bg-orange-50/50">
            <div className="container px-4 md:px-6 relative">
               <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                    <div className="space-y-4 text-left">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                        <span className="text-orange-500">One-to-One</span> Tutoring
                        </h2>
                        <p className="text-xl text-muted-foreground relative inline-block">
                        Highest Personal Attention
                        <svg
                            width="185"
                            height="12"
                            viewBox="0 0 185 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute -bottom-1 left-0"
                        >
                            <path
                            d="M2 9.25C35.5 6.08333 91.5 1.66667 183 1.66667"
                            stroke="#8B5CF6"
                            strokeWidth="3"
                            strokeLinecap="round"
                            />
                        </svg>
                        </p>
                    </div>
                    <div className="hidden lg:block">
                        <Image
                            src="/one-to-one.png"
                            alt="One-to-one tutoring session"
                            width={300}
                            height={150}
                            data-ai-hint="tutoring session"
                            className="object-contain"
                        />
                    </div>
               </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                    {tutoringCards.map((card, index) => (
                    <Card key={index} className="bg-white shadow-lg rounded-xl flex flex-col">
                        <CardContent className="p-6 flex-grow">
                        <div className="p-2 bg-orange-100 rounded-full w-fit mb-4">
                            {card.icon}
                        </div>
                        <h3 className="text-lg font-bold font-headline mb-2">{card.title}</h3>
                        <p className="text-sm text-muted-foreground">{card.description}</p>
                        </CardContent>
                        <div className="p-6 pt-0">
                            <div className="border-t border-gray-200 my-4"></div>
                            <p className="text-sm mb-4">
                                Starts At <span className="font-bold text-lg text-green-600">₹ {card.price}/hr</span>
                            </p>
                            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                                Find personal tutor <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>
                    </Card>
                    ))}
                </div>

                <div className="fixed right-4 bottom-24 flex flex-col gap-3 z-50">
                    <Button size="icon" className="rounded-full bg-purple-200 hover:bg-purple-300 text-purple-700 shadow-lg w-14 h-14">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
                        <span className="sr-only">Explore Offline Centres</span>
                    </Button>
                     <Button size="icon" className="rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-lg w-14 h-14">
                        <Phone className="w-7 h-7" />
                        <span className="sr-only">Call</span>
                    </Button>
                    <Button size="icon" className="rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg w-14 h-14">
                       <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M16.75 13.96c.25.13.41.2.52.28.11.08.19.18.25.28.06.1.1.17.13.2l.02.03a1.67 1.67 0 0 1 .15.75c0 .2-.06.39-.15.58a1.53 1.53 0 0 1-.49.62c-.22.2-.49.36-.72.46-.23.1-.5.18-.72.2a4.83 4.83 0 0 1-1.41.08 5.67 5.67 0 0 1-2.13-.53 9.48 9.48 0 0 1-3.21-2.2A11.58 11.58 0 0 1 5.3 9.35a7.71 7.71 0 0 1-.9-3.27 4.14 4.14 0 0 1 .08-1.12c.1-.32.25-.63.45-.88s.45-.48.72-.63A2.33 2.33 0 0 1 6.6 3c.12.02.24.03.36.03.23 0 .46.06.68.15.22.09.43.23.62.4s.35.38.48.57L9 5.3l.28.47.28.47c.22.36.44.73.65 1.1l.2.36c.07.13.1.28.1.42 0 .14-.04.28-.1.4a.88.88 0 0 1-.22.31l-.2.17-.32.27-.18.15c-.1.08-.16.14-.2.18a.33.33 0 0 0-.08.18c0 .09.02.16.05.21s.08.1.13.14a5.3 5.3 0 0 0 2.92 2.3c.1.04.18.06.24.06.1 0 .17-.02.21-.05a.79.79 0 0 0 .28-.27c.07-.1.13-.2.18-.3a.4.4 0 0 1 .1-.12c.07-.06.14-.1.21-.1s.14.01.2.03l.21.07.42.14.48.16.5.17h.01Z"></path></svg>
                        <span className="sr-only">WhatsApp</span>
                    </Button>
                </div>
            </div>
          </section>

          
          <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
            <div className="container px-4 md:px-6">
              <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center space-y-4">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                        Book your <span className="text-orange-500 relative inline-block">Free Demo
                            <svg
                            width="100%"
                            height="12"
                            viewBox="0 0 185 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute -bottom-1 left-0"
                            >
                            <path
                                d="M2 9.25C35.5 6.08333 91.5 1.66667 183 1.66667"
                                stroke="#FFD100"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                            </svg>
                        </span> session
                        </h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Get a free academic counselling session
                        </p>
                        <div className="w-fit">
                            <Button size="lg" id='book-demo' className="bg-orange-500 hover:bg-orange-600 text-white">
                                Book a free demo
                            </Button>
                        </div>
                    </div>
                    <Image
                        alt="Demo Session"
                        className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
                        height="310"
                        src="/demo-open-form.webp"
                        data-ai-hint="students learning tablet"
                        width="550"
                    />
                </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-8">
                What's 🔥 New on <span className="relative inline-block">Vedantu
                  <svg
                    width="100%"
                    height="12"
                    viewBox="0 0 140 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-1 left-0"
                  >
                    <path
                      d="M2 9.5C28.5 4.5 93.5 1.5 138 1.5"
                      stroke="#FFD100"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <Carousel opts={{ align: 'start', loop: true }}>
                <CarouselContent>
                  {whatsNewSlides.map((slide, index) => (
                    <CarouselItem key={index} className="md:basis-1/2">
                      <div className="p-1">
                        <div className="relative text-white p-8 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-400 to-orange-600 flex flex-col h-full">
                           <div className="absolute top-4 right-6">
                              <Image src="/logo-white.png" alt="Vedantu Logo" width={90} height={26} />
                           </div>
                           <h3 className="text-2xl font-bold font-headline mb-1">{slide.title}</h3>
                           {slide.subtitle && <h4 className="text-xl font-bold font-headline mb-4">{slide.subtitle}</h4>}
                           <ul className="space-y-2 mb-6 mt-4 flex-grow">
                            {slide.features.map((feature, i) => (
                              <li key={i} className="flex items-center gap-2">
                                {slide.subtitle ? <span className='text-white font-bold'>+</span> : <CheckCircle2 className="w-5 h-5 text-white" />}
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex justify-between items-end">
                              <Button className="bg-black text-white hover:bg-gray-800">Buy Now</Button>
                              <Image
                                src={slide.image}
                                alt={slide.title}
                                width={250}
                                height={94}
                                data-ai-hint={slide.imageHint}
                                className="object-contain"
                              />
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
              </Carousel>
            </div>
          </section>
          
           <section id="offerings" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-8">
                Explore all our <span className="text-orange-500 relative inline-block">offerings
                  <svg
                    width="100%"
                    height="12"
                    viewBox="0 0 140 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-1 left-0"
                  >
                    <path
                      d="M2 9.5C28.5 4.5 93.5 1.5 138 1.5"
                      stroke="#FFD100"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <div className="flex flex-wrap gap-2 mb-12">
                {offeringsClasses.map((item, index) => {
                  const isObj = typeof item === 'object';
                  const name = isObj ? item.name : item;
                  const isNew = isObj ? item.new : false;
                  const isActive = name === activeClass;

                  return (
                    <Button 
                      key={index} 
                      variant={isActive ? 'default' : 'outline'} 
                      className={`rounded-full ${isActive ? 'bg-gray-800 hover:bg-gray-900' : 'bg-white'}`}
                      onClick={() => setActiveClass(name)}
                    >
                      {name}
                      {isNew && <Badge className="ml-2 bg-yellow-400 text-black">NEW</Badge>}
                    </Button>
                  )
                })}
              </div>
              <h3 className="text-2xl font-bold font-headline mb-6">Study Materials</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {studyMaterials.map((material, index) => (
                  <Card key={index} className="overflow-hidden group">
                    <CardContent className="p-0">
                      <Image
                        src="https://placehold.co/256x256.png"
                        alt={material.alt}
                        width={256}
                        height={256}
                        data-ai-hint={material.imageHint}
                        className="w-full h-auto object-cover aspect-square"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section id="best-selling-products" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
            <div className="container px-4 md:px-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                  Best Selling Products
                </h2>
                <Link href="#" className="text-orange-500 font-semibold flex items-center gap-1">
                  View More <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {bestSellingProducts.map((product, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                      <div className="p-1">
                        <Card className="h-full flex flex-col">
                          <CardContent className="p-4 flex-grow">
                            <Image
                              src="https://placehold.co/250x300.png"
                              alt={product.image.alt}
                              width={250}
                              height={300}
                              data-ai-hint={product.image.hint}
                              className="rounded-md object-cover w-full h-auto aspect-[5/6] mb-4"
                            />
                            <h3 className="font-semibold text-sm h-10">{product.title}</h3>
                          </CardContent>
                          <div className="p-4 pt-0">
                            <div className="flex items-center gap-2 mb-4">
                                <p className="text-gray-500 line-through">₹{product.originalPrice}</p>
                                <Badge variant="outline" className="text-green-600 border-green-600">Sale</Badge>
                                <p className="font-bold text-lg ml-auto">₹{product.salePrice}</p>
                            </div>
                            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                                <ShoppingCartIcon className="w-4 h-4 mr-2" />
                                Add to cart
                            </Button>
                          </div>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/3 -translate-y-1/2" />
                <CarouselNext className="absolute right-0 top-1/3 -translate-y-1/2" />
              </Carousel>
            </div>
          </section>

          <section id="results" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                    Inspired students. Inspired <span className="relative inline-block">results
                      <svg width="100%" height="14" viewBox="0 0 132 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0">
                        <path d="M2 11.5C31.8333 7.66667 84 2.5 130 2.5" stroke="#FFD100" strokeWidth="4" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Our results reflect the passion, hardwork and efforts of our students and teachers.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">Explore courses</Button>
                    <Button size="lg" variant="outline">View our results</Button>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <Image
                    src="https://placehold.co/550x350.png"
                    alt="Inspired Students"
                    width={550}
                    height={350}
                    data-ai-hint="happy students"
                    className="rounded-lg mx-auto"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                {resultTabs.map((tab) => (
                  <Button
                    key={tab}
                    variant={activeResultTab === tab ? 'default' : 'outline'}
                    className={`rounded-full ${activeResultTab === tab ? 'bg-gray-800 hover:bg-gray-900 text-white' : 'bg-white text-gray-700'}`}
                    onClick={() => setActiveResultTab(tab)}
                  >
                    {tab}
                  </Button>
                ))}
              </div>

              <div>
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {currentResults.map((result, index) => (
                      <CarouselItem key={index}>
                        <Image
                          src="https://placehold.co/1200x350.png"
                          alt={result.alt}
                          width={1200}
                          height={350}
                          data-ai-hint={result.imageHint}
                          className="rounded-lg mx-auto"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
                </Carousel>
              </div>

            </div>
          </section>

          <section id="greatest-teachers" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
            <div className="container px-4 md:px-6">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  All teachers teach.
                  <br />
                  Greatest <span className="text-orange-500 relative inline-block">teachers
                    <svg width="100%" height="14" viewBox="0 0 132 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0">
                      <path d="M2 11.5C31.8333 7.66667 84 2.5 130 2.5" stroke="#FFD100" strokeWidth="4" strokeLinecap="round"/>
                    </svg>
                  </span> inspire
                </h2>
              </div>

              <Card className="shadow-lg p-6 mb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  {teacherFeatures.map((feature, index) => (
                    <div key={index} className="flex flex-col items-center gap-4">
                      {feature.icon}
                      <p className="text-muted-foreground">{feature.text}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {teachers.map((teacher, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                      <div className="p-2">
                        <Card className="overflow-hidden">
                          <CardContent className="p-0">
                            <Image
                              src={`https://placehold.co/300x350.png`}
                              alt={teacher.name}
                              width={300}
                              height={350}
                              data-ai-hint={teacher.imageHint}
                              className="w-full h-auto object-cover"
                            />
                            <div className="p-4 bg-gray-800 text-white rounded-b-lg">
                              <Badge variant="secondary" className="mb-2 bg-gray-200 text-gray-800">{teacher.experience}</Badge>
                              <h3 className="text-xl font-bold font-headline">{teacher.name}</h3>
                              <p className="text-sm text-gray-300">{teacher.role}</p>
                              <p className="text-sm font-semibold">{teacher.college}</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
              </Carousel>
            </div>
          </section>

          <section id="cta-final" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="text-center space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold font-headline">
                  Achieve more with Vedantu, get <span className="text-orange-500">Free</span> online counselling now
                </h2>
                <div className="flex justify-center gap-4">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">Book a demo</Button>
                  <Button size="lg" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50 hover:text-orange-600">Learn LIVE</Button>
                </div>
              </div>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </Dialog>
  );
}


export default function Home() {
  return <HomePageContent />;
}

    

    
