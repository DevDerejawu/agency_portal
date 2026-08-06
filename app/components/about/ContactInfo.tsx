import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa'; 
import { Card, CardContent } from '@/app/components/ui/Card';

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'devderejawu@gmail.com',
    href: 'mailto:devderejawu@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+251 997 254 060',
    href: 'tel:+251997254060',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bahir Dar, Ethiopia',
    href: null,
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon - Fri, 9:00 AM - 6:00 PM (EAT)',
    href: null,
  },
];


export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Get in Touch</h2>
        <p className="text-muted-foreground mt-1">
          Have questions? We'd love to hear from you.
        </p>
      </div>

      <div className="space-y-3">
        {contactDetails.map((item) => (
          <Card key={item.label} className="border-border hover:border-primary/30 transition-colors">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-2.5 shrink-0">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                {item.href ? (
                  <a 
                    href={item.href} 
                    className="text-sm font-medium hover:text-primary transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm font-medium">{item.value}</p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}