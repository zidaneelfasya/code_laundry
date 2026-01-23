import { Container } from "../ui/container";

export function Footer() {
  return (
    <footer className="bg-black py-20 text-white border-t border-white/10">
      <Container>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            <div>
               <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 max-w-xl">
                  LET'S TALK
               </h2>
               <a href="mailto:cosmiccodestudio1@gmail.com" className="text-2xl md:text-3xl text-neutral-400 hover:text-white transition-colors">
                  cosmiccodestudio@work
               </a>
            </div>
            
            <div className="flex flex-col justify-end space-y-8 md:space-y-0 md:flex-row md:space-x-12 items-end">
               <div className="text-neutral-500 space-y-2 text-sm uppercase tracking-widest text-right">
                  <p>Indonesia</p>
                  <p>Jakarta</p>
               </div>
               <div className="text-neutral-500 space-y-2 text-sm uppercase tracking-widest text-right">
                  <p>Instagram</p>
                  <p>Twitter</p>
                  <p>LinkedIn</p>
               </div>
            </div>
         </div>
         
         <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-neutral-600 text-sm">
            <p>Cosmicx Labs © 2026</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
         </div>
      </Container>
    </footer>
  );
}
