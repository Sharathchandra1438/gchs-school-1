import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const students = [
  { name: "Sadiya Parveen", marks: 562, image: "/assets/images/students/sadiya.png" },
  { name: "Shaik Abdul Wahab", marks: 558, image: "/assets/images/students/shaik_wahab.png" },
  { name: "C Bharath Kumar", marks: 554, image: "/assets/images/students/bharath.png" },
  { name: "Madain Mahwah", marks: 553, image: "/assets/images/students/madain.png" },
  { name: "M Manish Kumar", marks: 547, image: "/assets/images/students/manish.png" },
  { name: "K Srivani", marks: 519, image: "/assets/images/students/srivani.png" },
  { name: "K Srikanth", marks: 518, image: "/assets/images/students/srikanth.png" },
  { name: "K Sandeep", marks: 512, image: "/assets/images/students/sandeep.png" },
  { name: "K Rudra Prajwal", marks: 500, image: "/assets/images/students/rudra.png" },
  { name: "Alshifa", marks: 499, image: "/assets/images/students/alshifa.png" },
  { name: "MD Rehan", marks: 487, image: "/assets/images/students/rehan.png" },
  { name: "B Adithya", marks: 478, image: "/assets/images/students/adithya.png" },
  { name: "Shaik Numan Afroz", marks: 477, image: "/assets/images/students/numan.png" },
  { name: "H Krithika", marks: 475, image: "/assets/images/students/krithika.png" },
  { name: "Musfira Fathima", marks: 472, image: "/assets/images/students/musfira.png" },
  { name: "Muskan", marks: 472, image: "/assets/images/students/muskan.png" },
  { name: "P Keerthana", marks: 462, image: "/assets/images/students/keerthana.png" },
  { name: "S Avinash", marks: 455, image: "/assets/images/students/avinash.png" },
  { name: "K Srihari", marks: 450, image: "/assets/images/students/srihari.png" },
].sort((a, b) => b.marks - a.marks);

export function TopStudents() {
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) return;

    const intervalId = setInterval(() => {
      api.scrollNext();
    }, 2000);

    return () => clearInterval(intervalId);
  }, [api]);

  return (
    <section className="bg-navy py-12 overflow-hidden" data-ocid="home.top_students_section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-gold text-2xl md:text-4xl mb-3">
            Academic Excellence
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full mb-4" />
          <p className="text-white/70 font-body text-base max-w-2xl mx-auto">
            Honoring our top performers who have brought laurels to GCHS with their exceptional board results.
          </p>
        </div>
        
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {students.map((student, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3">
                <div className="p-2">
                  <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-smooth group overflow-hidden">
                    <CardContent className="flex flex-col items-center p-8 text-center relative">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-smooth">
                        <span className="text-gold text-4xl font-display font-bold italic">#{index + 1}</span>
                      </div>
                      
                      <Avatar className="w-28 h-28 mb-6 border-4 border-gold/20 group-hover:border-gold/40 transition-smooth shadow-lg">
                        <AvatarImage src={student.image} alt={student.name} className="object-cover" />
                        <AvatarFallback className="bg-gold/10 text-gold text-2xl font-bold">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <h3 className="font-display font-bold text-white text-xl mb-2 group-hover:text-gold transition-smooth">
                        {student.name}
                      </h3>
                      
                      <div className="inline-flex flex-col items-center">
                        <span className="text-gold text-3xl font-display font-bold">
                          {student.marks}
                        </span>
                        <span className="text-white/40 text-xs font-body tracking-widest uppercase">
                          Total Marks
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
