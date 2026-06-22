import { Button } from "@/components/ui/button";
import { createInvitation } from "./actions";

export default function BuilderPage() {
  return (
    <div className="flex flex-col md:flex-row h-full gap-6">
      {/* Editor Sidebar */}
      <div className="w-full md:w-96 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-8rem)]">
        <div className="p-4 border-b">
          <h2 className="font-bold text-lg">Invitation Builder</h2>
          <p className="text-sm text-slate-500">Create your digital invitation</p>
        </div>
        
        <form action={createInvitation} className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Section: Basic Info */}
          <section className="space-y-4">
            <h3 className="font-semibold text-slate-800 bg-slate-50 p-2 rounded-md">1. Basic Info</h3>
            <div>
              <label className="block text-sm mb-1 text-slate-600">Title (e.g. Romeo & Juliet Wedding)</label>
              <input type="text" name="title" required className="w-full border rounded-md px-3 py-2 text-sm" placeholder="Title" />
            </div>
            <div>
              <label className="block text-sm mb-1 text-slate-600">URL Slug</label>
              <div className="flex items-center">
                <span className="text-sm text-slate-400 bg-slate-50 px-3 py-2 border border-r-0 rounded-l-md">wedsaas.com/invite/</span>
                <input type="text" name="slug" required className="w-full border rounded-r-md px-3 py-2 text-sm" placeholder="romeo-juliet" />
              </div>
            </div>
          </section>

          {/* Section: Couple Info */}
          <section className="space-y-4">
            <h3 className="font-semibold text-slate-800 bg-slate-50 p-2 rounded-md">2. Couple Info</h3>
            <div>
              <label className="block text-sm mb-1 text-slate-600">Groom Name</label>
              <input type="text" name="groom_name" required className="w-full border rounded-md px-3 py-2 text-sm" placeholder="Groom Name" />
            </div>
            <div>
              <label className="block text-sm mb-1 text-slate-600">Bride Name</label>
              <input type="text" name="bride_name" required className="w-full border rounded-md px-3 py-2 text-sm" placeholder="Bride Name" />
            </div>
          </section>

          {/* Section: Event Details */}
          <section className="space-y-4">
            <h3 className="font-semibold text-slate-800 bg-slate-50 p-2 rounded-md">3. Event Details</h3>
            <div>
              <label className="block text-sm mb-1 text-slate-600">Akad/Matrimony Date</label>
              <input type="date" name="akad_date" className="w-full border rounded-md px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm mb-1 text-slate-600">Akad Venue</label>
              <input type="text" name="akad_venue" className="w-full border rounded-md px-3 py-2 text-sm" placeholder="Venue Name" />
            </div>
          </section>

          {/* Settings will be saved dynamically or via form submission */}
          <div className="pt-4 border-t">
            <Button type="submit" className="w-full">Save Invitation</Button>
          </div>
        </form>
      </div>

      {/* Live Preview Area */}
      <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center relative p-8">
        <div className="absolute top-4 left-4">
          <span className="bg-white/80 backdrop-blur px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm text-slate-600">
            Live Preview
          </span>
        </div>
        
        {/* Mobile Mockup */}
        <div className="w-[375px] h-[812px] bg-white rounded-[2.5rem] shadow-2xl border-8 border-slate-900 overflow-hidden relative">
          <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 rounded-b-3xl w-40 mx-auto z-50"></div>
          
          <iframe src="/invite/preview" className="w-full h-full border-0" title="Preview" />
        </div>
      </div>
    </div>
  );
}
