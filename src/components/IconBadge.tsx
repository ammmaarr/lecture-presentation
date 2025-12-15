import { type LucideProps } from "lucide-react";

interface IconBadgeProps {
  icon: React.ComponentType<LucideProps>;
  gradient?: string;
  size?: "sm" | "md" | "lg";
}

export const IconBadge = ({
  icon: Icon,
  gradient = "from-purple-400 to-pink-400",
  size = "lg",
}: IconBadgeProps) => {
  const sizeClasses = {
    sm: "p-3 w-8 h-8",
    md: "p-4 w-10 h-10",
    lg: "p-5 w-16 h-16",
  };

  return (
    <div
      className={`inline-flex ${sizeClasses[size]} rounded-2xl bg-gradient-to-br ${gradient}`}
    >
      <Icon className="w-full h-full text-white" />
    </div>
  );
};
