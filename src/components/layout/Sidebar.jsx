import React from 'react';
import { Button } from '../ui/button';
import { Instagram, Linkedin, Twitter, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = () => {

  const stayConnectedButtons = [
    { label: 'Newsletter', icon: '/logo.png', link: '/newsletter' },
    { label: 'Canva', icon: <Palette className="h-4 w-4" />, link: 'https://canva.com' },
    { label: 'Portfolio', icon: '/logo.png', link: '/' },
  ];

  const socialMediaButtons = [
    { label: 'Instagram', icon: <Instagram className="h-4 w-4 text-pink-500" />, link: '#' },
    { label: 'LinkedIn', icon: <Linkedin className="h-4 w-4 text-blue-500" />, link: '#' },
    { label: 'Twitter', icon: <Twitter className="h-4 w-4" />, link: '#' },
  ];

  return (
    <div className="sidebar fixed top-0 left-0 w-60 h-full bg-secondary text-accent p-4">

      {/* About Section */}
      <div className="mt-18 borderb text-[16px] aboutme">
        <h3 className="font-semibold text-accent">About me</h3>
        <p className="text-sm mt-3 mb-8 text-foreground">
          I'm <span className="text-primary-foreground">Aftab</span> — a UI/UX designer and technical content creator.  
          I create structured design systems, educational tech content, and visually engaging digital experiences.
        </p>
      </div>

      {/* Stay Connected */}
      <div className="mt-6 borderb text-[16px] aboutme">
        <h3 className="font-semibold text-accent">Stay Connected</h3>
        <div className="flex flex-col gap-2 mt-2 mb-6">
          {stayConnectedButtons.map((btn, index) => (
            <Link key={index} to={btn.link} target="_blank">
              <Button variant="ghost" className="px-0 py-0 justify-start h-6">
                <div className="flex items-center space-x-2">
                  {typeof btn.icon === "string" ? (
                    <img src={btn.icon} className="h-4" alt="" />
                  ) : (
                    btn.icon
                  )}
                  <span className="text-sm">{btn.label}</span>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </div>

      {/* Social Media */}
      <div className="mt-6 borderb text-[16px] aboutme">
        <h3 className="font-semibold text-accent">Find Me On</h3>
        <div className="flex flex-col gap-2 mt-2 mb-6">
          {socialMediaButtons.map((btn, index) => (
            <Link key={index} to={btn.link} target="_blank">
              <Button variant="ghost" className="px-0 py-0 justify-start h-8 hover:bg-transparent">
                <div className="flex items-center space-x-2">
                  {btn.icon}
                  <span className="text-sm">{btn.label}</span>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
