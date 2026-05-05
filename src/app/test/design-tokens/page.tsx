import { ColorSwatch } from './components/ColorSwatch';
import { TypeScale } from './components/TypeScale';
import { SpacingDemo } from './components/SpacingDemo';
import { ShadowDemo } from './components/ShadowDemo';
import { TouchDemo } from './components/TouchDemo';
import { LunarDemo } from './components/LunarDemo';

export default function DesignTokensPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-20">
      <header className="sticky top-0 bg-white z-10">
        <h1 className="text-[28px] font-semibold p-4 text-[#171717]">
          Design Token
        </h1>
      </header>

      <div className="space-y-0">
        <LunarDemo />
        <div className="h-px bg-[#E5E5E5] mx-4" />
        <ColorSwatch />
        <div className="h-px bg-[#E5E5E5] mx-4" />
        <TypeScale />
        <div className="h-px bg-[#E5E5E5] mx-4" />
        <SpacingDemo />
        <div className="h-px bg-[#E5E5E5] mx-4" />
        <ShadowDemo />
        <div className="h-px bg-[#E5E5E5] mx-4" />
        <TouchDemo />
      </div>
    </main>
  );
}
