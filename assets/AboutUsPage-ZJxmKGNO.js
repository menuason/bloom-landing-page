import{u as o,j as e,B as x,r as c,A as u,f as m}from"./index-VuOSZN8K.js";import{P as d}from"./PageDescriptionHeader-r6ASDnDd.js";import{P as h}from"./PageSection-Ci1hSpi8.js";import{A as b}from"./arrowIcon-DO1HlaEy.js";import{I as g}from"./ImageList-BI0a7B81.js";const f=()=>{const{t,i18n:s}=o();return e.jsxs(e.Fragment,{children:[e.jsx(d,{image:"../../about-us-page-photos/aboutUs.png",title:t("aboutUsPage.about.title"),navOne:t("aboutUsPage.about.nav2")}),e.jsx(h,{isImageFirst:!0,imageClassName:"w-full",image:"../../about-us-page-photos/mainPic.png",children:e.jsxs("div",{className:`flex flex-col justify-center
          lg:gap-8 lg:w-1/2
          md:gap-3
          xs:gap-3
         `,children:[e.jsx("p",{className:`
             lg:text-4xl lg:leading-[3rem] lg:self-start
             md:text-[26px] md:self-center md:font-semibold
             xs:text-2xl xs:self-start xs:font-semibold
           `,children:t("aboutUsPage.mainContent.title")}),e.jsxs("div",{className:"flex flex-col gap-8",children:[e.jsxs("div",{className:`flex flex-col font-normal text-bloomBody
              lg:text-base lg:gap-6
              md:text-base
              xs:text-base xs:leading-6
             `,children:[e.jsx("p",{children:t("aboutUsPage.mainContent.text.p1")}),e.jsx("p",{children:t("aboutUsPage.mainContent.text.p2")}),e.jsx("p",{children:t("aboutUsPage.mainContent.text.p3")}),e.jsx("p",{children:t("aboutUsPage.mainContent.text.p4")}),e.jsx("p",{children:t("aboutUsPage.mainContent.text.p5")})]}),e.jsx(x,{link:`/mission-and-vision/${s.language}`,type:"outlined",endIcon:e.jsx(b,{color:"black",width:24,height:24}),children:t("aboutUsPage.mainContent.button")})]})]})})]})},j=()=>{const{t}=o(),s=[{thumbnail:"../../about-us-page-photos/aest/aest.png",sliderImages:{title:t("aboutUsPage.gallerySection.imgTextOne"),images:["../../about-us-page-photos/aest/aest1.png","../../about-us-page-photos/aest/aest2.png","../../about-us-page-photos/aest/aest7.png","../../about-us-page-photos/aest/aest3.png","../../about-us-page-photos/aest/aest4.png","../../about-us-page-photos/aest/aest5.png","../../about-us-page-photos/aest/aest6.png"]}},{thumbnail:"../../about-us-page-photos/heating/heat.png",sliderImages:{title:t("aboutUsPage.gallerySection.imgTextTwo"),images:["../../about-us-page-photos/heating/heat-1.png","../../about-us-page-photos/heating/heat-2.png","../../about-us-page-photos/heating/heat-3.png","../../about-us-page-photos/heating/heat-4.png","../../about-us-page-photos/heating/heat-5.png","../../about-us-page-photos/heating/heat-6.png"]}},{thumbnail:"../../about-us-page-photos/env/env.png",sliderImages:{title:t("aboutUsPage.gallerySection.imgTextThree"),images:["../../about-us-page-photos/env/env-1.png","../../about-us-page-photos/env/env-2.png","../../about-us-page-photos/env/env-3.png","../../about-us-page-photos/env/env-4.png","../../about-us-page-photos/env/env-5.png","../../about-us-page-photos/env/env-6.png"]}},{thumbnail:"../../about-us-page-photos/packaging/packaging.png",sliderImages:{title:t("aboutUsPage.gallerySection.imgTextFour"),images:["../../about-us-page-photos/packaging/pac-1.png","../../about-us-page-photos/packaging/pac-2.png","../../about-us-page-photos/packaging/pac-3.png","../../about-us-page-photos/packaging/pac-4.png","../../about-us-page-photos/packaging/pac-5.png","../../about-us-page-photos/packaging/pac-6.png"]}}];return e.jsxs("div",{className:`flex flex-col gap-9
        lg:mt-8 lg:mb-40 lg:px-20 lg:gap-8
        md:mt-6 md:mb-[72px] md:px-8 md:gap-6
        xs:mt-8 xs:mb-12 xs:pl-4 xs:gap-4
       `,children:[e.jsxs("div",{className:`flex flex-col items-center gap-2 text-gray-950 justify-center
          lg:self-center
          md:self-center
          xs:self-start
         `,children:[e.jsx("p",{className:`text-[#232427] font-medium
           lg:text-4xl lg:self-center
           md:text-[26px] md:self-center md:font-semibold
           xs:text-2xl xs:self-start xs:font-semibold
          `,children:t("aboutUsPage.gallerySection.title")}),e.jsx("div",{className:"flex justify-center",children:e.jsx("p",{className:`font-normal text-[#323232]
              lg:text-base
              md:text-base
              xs:text-base
            `,children:t("aboutUsPage.gallerySection.text")})})]}),e.jsx(g,{images:s})]})},v=[{thumbnail:"../../about-us-page-photos/interior/interior.png",sliderImages:{images:["../../about-us-page-photos/interior/interior-1.png","../../about-us-page-photos/interior/interior-2.png","../../about-us-page-photos/interior/interior-3.png","../../about-us-page-photos/interior/interior-4.png"]}}],N=({images:t})=>{const{sliderImages:s}=t[0],[l,i]=c.useState(0),a=(s==null?void 0:s.images)||[],p=()=>{i(n=>(n+1)%a.length)},r=()=>{i(n=>(n-1+a.length)%a.length)};return e.jsxs("div",{className:"flex lg:w-full xs:justify-center md:justify-center relative",children:[e.jsx("div",{className:"flex items-center",children:e.jsx("button",{onClick:p,className:"lg:mx-2 lg:px-4 lg:h-12 lg:rounded lg:hover:bg-black/[.06] md:px-5 xs:px-5",children:e.jsx(u,{color:"black"})})}),e.jsxs("div",{className:"relative max-w-[600px]",children:[e.jsx("img",{src:a[l],alt:`Photo ${l+1}`,className:"w-full lg:w-full xs:w-[204px] md:w-[340px]"}),e.jsx("div",{className:"w-full h-full absolute m-auto top-0",children:e.jsx(g,{isForInlineSlider:!0,images:v,className:"opacity-0"})})]}),e.jsx("div",{className:"flex items-center",children:e.jsx("button",{onClick:r,className:"lg:mx-2 lg:px-4 lg:h-12 lg:rounded lg:hover:bg-black/[.06] md:px-5 xs:px-5",children:e.jsx(m,{color:"black"})})})]})},P=[{thumbnail:"../../about-us-page-photos/interior/interior.png",sliderImages:{images:["../../about-us-page-photos/interior/interior.png","../../about-us-page-photos/interior/slider-1.png","../../about-us-page-photos/interior/slider-2.png","../../about-us-page-photos/interior/slider-3.png"]}}],U=()=>{const{t}=o();return e.jsxs("div",{className:`flex
        lg:flex-row lg:px-20 lg:mt-[72px] lg:mb-[156px]
        md:flex-col md:gap-6 md:px-8 md:mt-12 md:mb-14
        xs:flex-col xs:gap-6 xs:px-4 xs:mt-6 xs:mb-14
     `,children:[e.jsxs("div",{className:`flex flex-col text-gray-950 justify-center
        lg:gap-8
        md:gap-3
        xs:gap-3
       `,children:[e.jsx("p",{className:`text-bloomTitle font-medium
           lg:text-4xl lg:self-start lg:leading-[3rem]
           md:text-[26px] md:self-center md:font-semibold
           xs:text-2xl xs:self-start xs:font-semibold
          `,children:t("aboutUsPage.interiorSection.title")}),e.jsx("div",{className:`flex flex-col gap-8 font-normal text-bloomBody
          lg:text-base
          md:text-base
          xs:text-base
         `,children:e.jsxs("div",{className:"flex flex-col w-full lg:gap-6 xs:leading-6",children:[e.jsxs("div",{className:"flex flex-col",children:[e.jsx("p",{children:t("aboutUsPage.interiorSection.p1")}),e.jsx("p",{children:t("aboutUsPage.interiorSection.p2")})]}),e.jsx("div",{className:`hidden
                lg:flex-col lg:block lg:gap-6
                md:flex md:flex-col
               `,children:e.jsxs("div",{className:"flex flex-col lg:gap-6 xs:leading-6",children:[e.jsx("p",{children:t("aboutUsPage.interiorSection.p3")}),e.jsx("p",{children:t("aboutUsPage.interiorSection.p4")})]})})]})})]}),e.jsxs("div",{className:"flex flex-col gap-6 min-w-[50%]",children:[e.jsx("div",{className:"w-full h-full",children:e.jsx(N,{images:P})}),e.jsxs("div",{className:"hidden lg:hidden md:hidden xs:block xs:text-base text-bloomBody xs:leading-6",children:[e.jsx("p",{children:t("aboutUsPage.interiorSection.p3")}),e.jsx("p",{children:t("aboutUsPage.interiorSection.p4")})]})]})]})},T=()=>e.jsxs(e.Fragment,{children:[e.jsx(f,{}),e.jsx(j,{}),e.jsx(U,{})]});export{T as default};
