import type { Metadata, Viewport } from 'next'
import { person } from '@/lib/content/person'
import { TargetFrame } from '@/components/interaction/target-frame'
import './globals.css'
export const metadata: Metadata = {
 title: {default:person.name+' | Portfolio',template:'%s | '+person.name},
 description:'Projects, research and academic work by Faizan Chaudhry, B.Tech student at IIIT Delhi.',
 icons: {icon:'/icon.svg'}
}
export const viewport: Viewport = {colorScheme:'light dark',themeColor:[{media:'(prefers-color-scheme: light)',color:'#ededea'},{media:'(prefers-color-scheme: dark)',color:'#141518'}]}
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{var t=localStorage.getItem('portfolio-theme');document.documentElement.classList.toggle('dark',t?t==='dark':true)}catch(e){}"}}/></head><body><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-surface p-3">Skip to content</a>{children}<TargetFrame/></body></html>
}
