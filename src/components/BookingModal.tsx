import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

const services = [
  "Signature Cut",
  "Hot Towel Shave",
  "Beard Sculpting",
];

export default function BookingModal({ trigger }: { trigger: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // Optionally open WhatsApp
      // window.open(`https://wa.me/15551234567?text=Booking: ${service}, ${date}, ${time}, ${name}, ${phone}`);
    }, 1200);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="bg-background text-cream border-none shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display text-primary">Book Your Session</DialogTitle>
          <DialogDescription className="text-cream-muted">Select your service and preferred time below.</DialogDescription>
        </DialogHeader>
        {success ? (
          <div className="py-8 text-center">
            <div className="mb-4 text-xl text-primary">Booking Confirmed!</div>
            <div className="text-cream-muted">Thank you, {name}. We look forward to seeing you.</div>
            <Button className="mt-8 w-full" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 font-body text-xs uppercase tracking-[0.2em] text-cream-muted">Service</label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger className="w-full" aria-label="Select service">
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-2 font-body text-xs uppercase tracking-[0.2em] text-cream-muted">Date</label>
              <Calendar mode="single" selected={date} onSelect={setDate} required />
            </div>
            <div>
              <label className="block mb-2 font-body text-xs uppercase tracking-[0.2em] text-cream-muted">Time</label>
              <Input type="time" value={time} onChange={e => setTime(e.target.value)} required />
            </div>
            <div>
              <label className="block mb-2 font-body text-xs uppercase tracking-[0.2em] text-cream-muted">Name</label>
              <Input value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div>
              <label className="block mb-2 font-body text-xs uppercase tracking-[0.2em] text-cream-muted">Phone</label>
              <Input value={phone} onChange={e => setPhone(e.target.value)} required />
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full" disabled={loading} aria-busy={loading}>
                {loading ? "Booking..." : "Book Appointment"}
              </Button>
              <Button type="button" className="w-full mt-2 bg-green-600 hover:bg-green-700" onClick={() => {
                window.open(`https://wa.me/15551234567?text=Booking: ${service}, ${date?.toLocaleDateString()}, ${time}, ${name}, ${phone}`);
              }}>
                Book via WhatsApp
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
