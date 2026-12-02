import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as L,expect as S}from"./index-DH-M5T-F.js";import{r as p}from"./index-kmstmYw1.js";const o=p.forwardRef(function({size:s="md",variant:i="on-page",title:d,items:N=[],action:c,className:T,children:I,...C},z){const m=p.useId(),E=["ds-containedlist",`ds-containedlist--${s}`,`ds-containedlist--${i}`,T].filter(Boolean).join(" ");return e.jsxs("div",{ref:z,className:E,"data-testid":"ds-containedlist",...C,children:[d?e.jsxs("div",{className:"ds-containedlist__head",children:[e.jsx("h3",{id:m,className:"ds-containedlist__title",children:d}),c?e.jsx("div",{className:"ds-containedlist__action",children:c}):null]}):null,e.jsx("ul",{className:"ds-containedlist__list","aria-labelledby":d?m:void 0,children:N.map(a=>e.jsx("li",{className:"ds-containedlist__item",children:a.onSelect?e.jsxs("button",{type:"button",className:"ds-containedlist__row",onClick:a.onSelect,disabled:a.disabled,children:[e.jsx("span",{className:"ds-containedlist__label",children:a.label}),a.meta?e.jsx("span",{className:"ds-containedlist__meta",children:a.meta}):null]}):e.jsxs("div",{className:"ds-containedlist__row",children:[e.jsx("span",{className:"ds-containedlist__label",children:a.label}),a.meta?e.jsx("span",{className:"ds-containedlist__meta",children:a.meta}):null]})},a.id))}),I]})});o.__docgenInfo={description:'A list with a title.\n\nThe title and the list are tied together with `aria-labelledby`, so screen readers first say "what this is a list of".\nIf items can be clicked, use a `button` — an `li` with only onClick can\'t be pressed with the keyboard.',methods:[],displayName:"ContainedList",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"on-page" | "disclosed"',elements:[{name:"literal",value:'"on-page"'},{name:"literal",value:'"disclosed"'}]},description:"Figma: Variant",defaultValue:{value:'"on-page"',computed:!1}},title:{required:!1,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"ContainedListEntry"}],raw:"ContainedListEntry[]"},description:"",defaultValue:{value:"[]",computed:!1}},action:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const V={title:"Components/ContainedList",component:o,tags:["autodocs"],parameters:{layout:"centered"},args:{title:"Needs review",items:[{id:"1",label:"--color-primary",meta:"Inferred 0.40"},{id:"2",label:"--color-on-primary",meta:"Inferred 0.55"},{id:"3",label:"--color-overlay",meta:"Synthesized 0.30"}],variant:"on-page",size:"md"},argTypes:{variant:{control:"inline-radio",options:["on-page","disclosed"]},size:{control:"inline-radio",options:["sm","md","lg"]}}},r={args:{variant:"on-page"},play:async({canvasElement:t})=>{const s=L(t);await S(s.getByTestId("ds-containedlist")).toBeInTheDocument()}},l={args:{variant:"disclosed"}},n={parameters:{controls:{disable:!0}},render:t=>e.jsx("div",{style:{display:"grid",gap:16},children:["on-page","disclosed"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md","lg"].map(i=>e.jsx(o,{...t,variant:s,size:i},i))},s))})};var u,g,y;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    variant: "on-page"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-containedlist")).toBeInTheDocument();
  }
}`,...(y=(g=r.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var v,h,f;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: "disclosed"
  }
}`,...(f=(h=l.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var x,_,b,j,w;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["on-page", "disclosed"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md", "lg"] as const).map(size => <ContainedList key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(b=(_=n.parameters)==null?void 0:_.docs)==null?void 0:b.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant × Size.",...(w=(j=n.parameters)==null?void 0:j.docs)==null?void 0:w.description}}};const D=["OnPage","Disclosed","Matrix"];export{l as Disclosed,n as Matrix,r as OnPage,D as __namedExportsOrder,V as default};
