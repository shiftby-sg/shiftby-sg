"use client";
import { useEffect, useRef } from "react";
import { policyContent } from "./policy-content";
import "./policy-r15.css";
export default function PolicyReader() {
 const rootRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=rootRef.current; if(!root)return;
  const header=document.querySelector<HTMLElement>("header");
  const contents=root.querySelector<HTMLDetailsElement>(".mobile-contents")!;
  const sidebar=root.querySelector<HTMLElement>(".contents")!;
  const measure=document.createElement("span"); measure.style.cssText="position:absolute;display:block;visibility:hidden;width:1rem;height:1rem";root.append(measure);
  let focusedNav:HTMLElement|null=null;
  let previousNav:HTMLElement|null=null;
  const onFocusIn=(event:FocusEvent)=>{const target=event.target as HTMLElement;focusedNav=target.closest(".contents,.mobile-contents")?target:null};
  const onPointerDown=(event:PointerEvent)=>{if(!(event.target as HTMLElement).closest(".contents,.mobile-contents"))focusedNav=null};
  const sync=()=>{if(header)root.style.setProperty("--doc-header-height",header.getBoundingClientRect().height+"px");const active=document.activeElement;root.classList.toggle("compactContents",window.innerWidth<=1100||290/measure.getBoundingClientRect().width<18);const nav=visibleContents();if(previousNav&&previousNav!==nav&&focusedNav&&previousNav.contains(focusedNav)&&(active===document.body||previousNav.contains(active)))showContents(focusedNav.getAttribute("href")||lastContentsHref,false);previousNav=nav};
  const visibleContents=()=>getComputedStyle(contents).display==="none"?sidebar:contents;
  const showStart=()=>{contents.open=false;const heading=root.querySelector<HTMLElement>(".hero h1")!;heading.tabIndex=-1;heading.focus({preventScroll:true});window.scrollTo(0,0)};
  const showSection=(id:string,push=true)=>{const section=Array.from(root.querySelectorAll<HTMLElement>(".document section[id]")).find(section=>"#"+section.id===id);if(!section){showStart();return}const heading=section.querySelector<HTMLElement>("h2")!;heading.tabIndex=-1;contents.open=false;if(push)history.pushState({kind:"section",id},"",id);heading.focus({preventScroll:true});window.scrollTo(0,section.getBoundingClientRect().top+scrollY-(header?.getBoundingClientRect().height||0)-16)};
  const showContents=(id:string,push=true)=>{const nav=visibleContents();const item=Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href]")).find(a=>a.getAttribute("href")===id);if(!item)return;if(nav===contents)contents.open=true;root.querySelectorAll(".contents a,.mobile-contents a").forEach(a=>a.classList.remove("current"));item.classList.add("current");if(push)history.pushState({kind:"contents",focus:id},"","#contents");item.focus({preventScroll:true});item.scrollIntoView({block:"center"})};
  let lastContentsHref="#client-information";
  const onClick=(event:MouseEvent)=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const a=(event.target as HTMLElement).closest<HTMLAnchorElement>("a");
   if(!a||!root.contains(a))return;
   const href=a.getAttribute("href");
   if(a.classList.contains("back-contents")){event.preventDefault();showContents("#"+a.closest("section")?.id);return}
   if(!a.closest(".contents,.mobile-contents,.hero")||!href?.startsWith("#"))return;
   event.preventDefault();lastContentsHref=href;
   // Keep each saved origin's URL consistent with the view restored by Back or reload.
   if(a.closest(".hero")){
    history.replaceState({...history.state,kind:"start"},"",location.pathname+location.search);
   }else if(!location.hash||location.hash==="#contents"||history.state?.kind==="contents"||history.state?.kind==="start"){
    history.replaceState({...history.state,kind:"contents",focus:href},"","#contents");
   }else if(!history.state?.kind){
    history.replaceState({...history.state,kind:"section",id:location.hash},"",location.href);
   }
   showSection(href);
  };
  const onPop=(event:PopStateEvent)=>requestAnimationFrame(()=>{const state=event.state;if(state?.kind==="start")showStart();else if(state?.kind==="contents")showContents(state.focus,false);else if(state?.kind==="section")showSection(state.id,false);else if(location.hash==="#contents")showContents(lastContentsHref,false);else if(location.hash)showSection(location.hash,false);else showStart()});
  root.addEventListener("click",onClick);document.addEventListener("focusin",onFocusIn);document.addEventListener("pointerdown",onPointerDown);window.addEventListener("popstate",onPop);window.addEventListener("resize",sync);const observer=new ResizeObserver(sync);observer.observe(measure);if(header)observer.observe(header);sync();

  const initialFocus = requestAnimationFrame(() => {
    if (location.hash === "#contents") {
      if (history.state?.kind === "contents" || visibleContents() === sidebar) {
        showContents(history.state?.focus || lastContentsHref, false);
      } else {
        contents.open = true;
        contents.querySelector("summary")?.focus({ preventScroll: true });
        contents.scrollIntoView({ block: "start" });
      }
    } else if (location.hash) {
      showSection(location.hash, false);
    } else if (history.state?.kind === "start") {
      showStart();
    }
  });

  return()=>{cancelAnimationFrame(initialFocus);root.removeEventListener("click",onClick);document.removeEventListener("focusin",onFocusIn);document.removeEventListener("pointerdown",onPointerDown);window.removeEventListener("popstate",onPop);window.removeEventListener("resize",sync);observer.disconnect();measure.remove()};
 },[]);
 return <div ref={rootRef} className="policyR15" dangerouslySetInnerHTML={{__html:policyContent}} />;
}
