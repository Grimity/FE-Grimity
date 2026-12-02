import * as React from 'react';
import { CommissionTab } from "@grimity/gds-web";
import * as S from "@ds-stories/src/components/common/SegmentedControl/CommissionTab/CommissionTab.stories";

function compose(S: any, key: string) {
  const meta: any = S.default ?? {};
  const st: any = S[key];
  const args: any = { ...(meta.args ?? {}), ...(st && st.args ? st.args : {}) };
  // Storybook resolves argTypes.mapping (control value -> real arg) before
  // rendering; mirror that so mapped args don't render raw.
  const at: any = { ...(meta.argTypes ?? {}), ...(st && st.argTypes ? st.argTypes : {}) };
  for (const k of Object.keys(args)) {
    const m = at[k] && at[k].mapping;
    if (m && typeof m === 'object' && args[k] in m) args[k] = m[args[k]];
  }
  const title: string = typeof meta.title === 'string' ? meta.title : '';
  const ctx: any = {
    args, name: key, title, kind: title, id: '', componentId: '',
    globals: {}, viewMode: 'story',
    parameters: (st && st.parameters) ?? meta.parameters ?? {},
  };
  let render: (() => any) | null = null;
  if (st && typeof st.render === 'function') render = () => st.render(args, ctx);
  else if (typeof st === 'function') render = () => st(args, ctx);
  else if (typeof meta.render === 'function') render = () => meta.render(args, ctx);
  else {
    const C = (st && st.component) || meta.component;
    if (C) render = () => React.createElement(C, args);
  }
  if (!render) return () => null;
  // [].concat: a single function is legal CSF decorator shorthand. A
  // decorator returning undefined (stubbed addon) falls through to the inner
  // render — otherwise one unrecognized addon blanks the cell silently.
  const decorators: any[] = ([] as any[]).concat((st && st.decorators) ?? []).concat(meta.decorators ?? []);
  return decorators.reduce((inner: any, dec: any) => () => {
    const out = dec(inner, ctx);
    return out === undefined ? inner() : out;
  }, render);
}

export const Active = /* Active */ compose(S, "Active");
export const Inactive = /* Inactive */ compose(S, "Inactive");
const COMMISSION_GROUP_TABS = ["정보", "포트폴리오", "후기"];
const COMMISSION_GROUP_CSS =
  ".gds-preview-commission-group{display:flex;align-items:center;width:400px;border-radius:8px;background-color:var(--surface-gray-subtler)}" +
  ".gds-preview-commission-group>button{flex:1;white-space:nowrap}";

export function Group() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  return (
    <>
      <style>{COMMISSION_GROUP_CSS}</style>
      <div className="gds-preview-commission-group">
        {COMMISSION_GROUP_TABS.map((title, index) => (
          <CommissionTab
            key={title}
            size="lg"
            active={activeIndex === index}
            title={title}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </>
  );
}
