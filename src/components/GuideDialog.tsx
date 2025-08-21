import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const GuideDialog = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Open the dialog after a 2-second delay on every page load.
    const timer = setTimeout(() => {
      setOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <DialogContent
            className="bg-transparent p-0 border-none shadow-none"
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white text-[#2B2A6B] rounded-lg p-6"
            >
              <DialogHeader>
                <DialogTitle className="text-center">Welcome!</DialogTitle>
                <DialogDescription className="text-center">         
                  Get your free guide on launching your business, along with
                  many more growth strategies and insights. 
                </DialogDescription>
              </DialogHeader>
              <div>
                <img
                  src="/book_cover.webp"
                  alt="Guide Cover"
                  className="md:mt-2 w-full h-auto mb-4 rounded-lg shadow-lg"
                  loading="eager"
                />
              </div>
              <a
                href="https://tvmcircle.substack.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="mt-4 w-full font-bold bg-[#2B2A6B] hover:bg-blue-900 text-white">
                  Download Now
                </Button>
              </a>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
};

export default GuideDialog;
