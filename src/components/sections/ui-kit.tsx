import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MousePointer2, Keyboard, Layout, Tag, Clock, Sparkles } from 'lucide-react';

const UIKitSection = () => {
  return (
    <section id="ui-kit" className="px-6 sm:px-8 md:px-12 lg:px-16 py-16 scroll-mt-16 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2 text-black dark:text-white">
            Reusable <span className="text-indigo-600 dark:text-indigo-400">UI Kit</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-sm md:text-base leading-relaxed">
            Production-ready Tailwind snippets. Accessible by keyboard, responsive, and dark-mode friendly.
          </p>
          <div className="mt-4 flex items-center gap-2 px-3 py-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-lg border border-orange-100 dark:border-orange-900/40 w-fit text-sm">
            <Clock className="w-4 h-4" />
            <span>More components are coming soon.</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Buttons showcase */}
          <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <MousePointer2 className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-lg text-black dark:text-white">Buttons</h3>
              </div>
              <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/40 text-[10px] uppercase font-bold tracking-wider">ready</Badge>
            </div>
            
            <div className="flex flex-wrap gap-4 items-center">
              <Button className="bg-indigo-600 hover:bg-indigo-700 h-10 px-4 rounded-lg">Primary</Button>
              <Button variant="outline" className="border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 h-10 px-4 rounded-lg dark:text-gray-300">Outline</Button>
              <Button className="bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white h-10 px-4 rounded-lg">Solid (Dark)</Button>
              <Button variant="ghost" className="text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 h-10 px-4 rounded-lg">Ghost</Button>
            </div>
            
            <div className="mt-6">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white h-10 px-4 rounded-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                With Icon
              </Button>
            </div>
          </div>

          {/* Inputs showcase */}
          <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-lg text-black dark:text-white">Inputs</h3>
              </div>
              <Badge variant="outline" className="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/40 text-[10px] uppercase font-bold tracking-wider">coming soon</Badge>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="ui-name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</Label>
                <Input id="ui-name" placeholder="John Doe" className="border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-indigo-500 rounded-lg h-10" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ui-email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</Label>
                <Input id="ui-email" type="email" placeholder="you@example.com" className="border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-indigo-500 rounded-lg h-10" />
              </div>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="subscribe" className="rounded-md border-gray-300 dark:border-gray-600 data-[state=checked]:bg-indigo-600" defaultChecked />
                  <label htmlFor="subscribe" className="text-sm font-medium leading-none text-gray-700 dark:text-gray-300 cursor-pointer">Subscribe</label>
                </div>
                
                <Select defaultValue="basic">
                  <SelectTrigger className="w-[140px] border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg h-10">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-900 dark:border-gray-700">
                    <SelectItem value="basic">Basic</SelectItem>
                    <SelectItem value="pro">Pro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Cards showcase */}
          <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Layout className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-lg text-black dark:text-white">Cards</h3>
              </div>
              <Badge variant="outline" className="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/40 text-[10px] uppercase font-bold tracking-wider">coming soon</Badge>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm flex flex-col">
                <div className="h-24 bg-gradient-to-br from-indigo-500 to-indigo-700"></div>
                <div className="p-4">
                  <h4 className="font-bold text-[15px] mb-1 text-black dark:text-white">Gradient Header</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">Simple content card with header media.</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="h-8 text-[11px] px-3 bg-indigo-600 rounded-md">Action</Button>
                    <Button size="sm" variant="outline" className="h-8 text-[11px] px-3 border-gray-200 dark:border-gray-700 dark:text-gray-300 rounded-md">Secondary</Button>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm flex flex-col justify-center">
                <h4 className="font-bold text-[15px] mb-2 text-black dark:text-white">Plain Card</h4>
                <ul className="space-y-1.5">
                  {["Title + body", "Buttons / links", "Works on dark mode"].map((item, i) => (
                    <li key={i} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Badges showcase */}
          <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-lg text-black dark:text-white">Badges & Chips</h3>
              </div>
              <Badge variant="outline" className="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/40 text-[10px] uppercase font-bold tracking-wider">coming soon</Badge>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-indigo-600 hover:bg-indigo-600 rounded-full px-3 py-0.5 text-xs font-medium">New</Badge>
              <Badge variant="outline" className="rounded-full px-3 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700">Beta</Badge>
              <Badge className="bg-emerald-500 hover:bg-emerald-500 rounded-full px-3 py-0.5 text-xs font-medium">Success</Badge>
              <Badge className="bg-amber-500 hover:bg-amber-500 rounded-full px-3 py-0.5 text-xs font-medium">Warning</Badge>
              <Badge className="bg-rose-500 hover:bg-rose-500 rounded-full px-3 py-0.5 text-xs font-medium">Error</Badge>
              <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full px-3 py-0.5 text-xs font-medium">Neutral</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UIKitSection;