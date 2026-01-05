import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  rating?: number;
}

const TestimonialCard = ({ quote, author, role, company, avatar, rating = 5 }: TestimonialCardProps) => {
  return (
    <div className="p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300">
      {/* Rating Stars */}
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
        ))}
      </div>
      
      {/* Quote */}
      <blockquote className="text-foreground text-lg leading-relaxed mb-6">
        "{quote}"
      </blockquote>
      
      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
          {avatar ? (
            <img src={avatar} alt={author} className="w-full h-full rounded-full object-cover" />
          ) : (
            author.charAt(0)
          )}
        </div>
        <div>
          <p className="font-medium text-foreground">{author}</p>
          <p className="text-sm text-muted-foreground">{role}, {company}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
