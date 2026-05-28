"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, IndianRupee, PieChart, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface OnboardingFlowProps {
  hasData: boolean;
}

export function OnboardingFlow({ hasData }: OnboardingFlowProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [income, setIncome] = useState("");

  useEffect(() => {
    // Only show if no data exists and user hasn't completed onboarding in this browser
    const completed = localStorage.getItem("fintrack_onboarded");
    if (!hasData && !completed) {
      setOpen(true);
    }
  }, [hasData]);

  const handleComplete = () => {
    if (income) {
      localStorage.setItem("fintrack_monthly_income", income);
    }
    localStorage.setItem("fintrack_onboarded", "true");
    setOpen(false);
  };

  const steps = [
    {
      id: 1,
      title: "Welcome to FinTrack \u2728",
      description: "Your AI-powered personal finance assistant. Let's get your dashboard set up in just a few clicks.",
      icon: <Sparkles className="w-12 h-12 text-indigo-400 mb-4" />,
      content: (
        <div className="text-slate-400 text-sm space-y-4">
          <p>We'll help you take control of your money using the proven 50/30/20 budgeting rule.</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Connect your bank accounts securely</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Automatically categorize your spending</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Get personalized advice from your AI Coach</li>
          </ul>
        </div>
      )
    },
    {
      id: 2,
      title: "Set your baseline",
      description: "To give you accurate budget targets, what is your estimated monthly take-home income?",
      icon: <IndianRupee className="w-12 h-12 text-emerald-400 mb-4" />,
      content: (
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="income">Monthly Income (INR)</Label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-500">₹</span>
              <Input
                id="income"
                type="number"
                placeholder="75000"
                className="pl-8"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
              />
            </div>
            <p className="text-xs text-slate-500">You can always change this later in settings.</p>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Your 50/30/20 Plan",
      description: "Based on your income, here is your recommended monthly budget structure.",
      icon: <PieChart className="w-12 h-12 text-blue-400 mb-4" />,
      content: (
        <div className="space-y-3 mt-4">
          {income ? (
            <>
              <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <span className="text-slate-300">Needs (50%)</span>
                <span className="font-medium text-emerald-400">₹{((Number(income) * 50) / 100).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <span className="text-slate-300">Wants (30%)</span>
                <span className="font-medium text-amber-400">₹{((Number(income) * 30) / 100).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <span className="text-slate-300">Savings (20%)</span>
                <span className="font-medium text-indigo-400">₹{((Number(income) * 20) / 100).toLocaleString('en-IN')}</span>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-400 text-center py-4">Skip for now, we'll calculate this once you add transactions.</p>
          )}
        </div>
      )
    }
  ];

  const currentStep = steps.find(s => s.id === step)!;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-slate-100 p-0 overflow-hidden">
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center text-center"
            >
              {currentStep.icon}
              <DialogHeader className="items-center text-center space-y-2">
                <DialogTitle className="text-2xl">{currentStep.title}</DialogTitle>
                <DialogDescription className="text-slate-400">
                  {currentStep.description}
                </DialogDescription>
              </DialogHeader>
              <div className="w-full mt-4 text-left">
                {currentStep.content}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <DialogFooter className="p-6 pt-0 sm:justify-between flex-row items-center">
          <div className="flex gap-1">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1.5 w-6 rounded-full ${step >= i ? 'bg-indigo-500' : 'bg-slate-800'}`} />
            ))}
          </div>
          
          <div className="flex gap-2">
            {step > 1 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
            )}
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)} className="bg-indigo-600 hover:bg-indigo-700">
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleComplete} className="bg-emerald-600 hover:bg-emerald-700">
                Get Started
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
