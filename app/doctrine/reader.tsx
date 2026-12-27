"use client";
import { useEffect, useRef } from "react";
import { doctrineContent } from "./doctrine-content";
import "./doctrine-r19.css";
export default function DoctrineReader() {
 const rootRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=rootRef.current; if(!root)return;
  const header=document.querySelector<HTMLElement>("header");
  const contents=root.querySelector<HTMLDetailsElement>(".mobile-contents")!;
  const sidebar=root.querySelector<HTMLElement>(".contents")!;
  const measure=document.createElement("span"); measure.style.cssText="position:absolute;display:block;visibility:hidden;width:1rem;height:1rem";root.append(measure);
  const sync=()=>{if(header)root.style.setProperty("--doc-header-height",header.getBoundingClientRect().height+"px");const old=document.activeElement?.closest(".contents,.mobile-contents");const href=document.activeElement?.getAttribute("href");root.classList.toggle("compactContents",window.innerWidth<=1100||290/measure.getBoundingClientRect().width<18);if(old&&href&&getComputedStyle(old).display==="none")showContents(href,false)};
  const visibleContents=()=>getComputedStyle(contents).display==="none"?sidebar:contents;
  const showSection=(id:string,push=true)=>{const section=root.querySelector<HTMLElement>(id);if(!section)return;const heading=section.querySelector<HTMLElement>("h2")!;heading.tabIndex=-1;contents.open=false;if(push)history.pushState({kind:"section",id},"",id);heading.focus({preventScroll:true});window.scrollTo(0,section.getBoundingClientRect().top+scrollY-(header?.getBoundingClientRect().height||0)-16)};
  const showContents=(id:string,push=true)=>{const nav=visibleContents();const item=Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href]")).find(a=>a.getAttribute("href")===id);if(!item)return;if(nav===contents)contents.open=true;root.querySelectorAll(".contents a,.mobile-contents a").forEach(a=>a.classList.remove("current"));item.classList.add("current");if(push)history.pushState({kind:"contents",focus:id},"","#contents");item.focus({preventScroll:true});item.scrollIntoView({block:"center"})};
  let lastContentsHref="#founder-proposition";
  const onClick=(event:MouseEvent)=>{const a=(event.target as HTMLElement).closest<HTMLAnchorElement>("a");if(!a||!root.contains(a))return;const href=a.getAttribute("href");if(a.classList.contains("back-contents")){event.preventDefault();showContents("#"+a.closest("section")?.id);return}if(!a.closest(".contents,.mobile-contents")||!href?.startsWith("#"))return;event.preventDefault();lastContentsHref=href;if(!history.state?.kind)history.replaceState(location.hash&&location.hash!=="#contents"?{kind:"section",id:location.hash}:{kind:"contents",focus:href},"",location.href);showSection(href)};
  const onPop=(event:PopStateEvent)=>requestAnimationFrame(()=>{const state=event.state;if(state?.kind==="contents")showContents(state.focus,false);else if(state?.kind==="section")showSection(state.id,false);else if(location.hash==="#contents")showContents(lastContentsHref,false);else if(location.hash)showSection(location.hash,false);else{contents.open=false;root.querySelector<HTMLElement>(".hero h1")?.focus({preventScroll:true});window.scrollTo(0,0)}});
  root.addEventListener("click",onClick);window.addEventListener("popstate",onPop);window.addEventListener("resize",sync);const observer=new ResizeObserver(sync);observer.observe(measure);if(header)observer.observe(header);sync();

  const initialFocus = requestAnimationFrame(() => {
    if (location.hash === "#contents") {
      if (visibleContents() === sidebar) {
        showContents(lastContentsHref, false);
      } else {
        contents.open = true;
        contents.querySelector("summary")?.focus({ preventScroll: true });
        contents.scrollIntoView({ block: "start" });
      }
    } else if (location.hash) {
      showSection(location.hash, false);
    }
  });

  return()=>{cancelAnimationFrame(initialFocus);root.removeEventListener("click",onClick);window.removeEventListener("popstate",onPop);window.removeEventListener("resize",sync);observer.disconnect();measure.remove()};
 },[]);
 return <div ref={rootRef} className="doctrineR19" dangerouslySetInnerHTML={{__html:doctrineContent}} />;
}
