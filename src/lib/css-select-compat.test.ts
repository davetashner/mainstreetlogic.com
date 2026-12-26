import * as cssSelect from 'css-select';
import { Element } from 'domhandler';
import { optimize } from 'svgo';
import { describe, expect, it } from 'vitest';

describe('css-select dependency compatibility', () => {
  it('matches elements using the default adapter', () => {
    expect(cssSelect.is(new Element('rect', {}), 'rect')).toBe(true);

    const rect = new Element('rect', { class: 'box' });
    expect(cssSelect.is(rect, '.box')).toBe(true);
    expect(cssSelect.is(rect, 'circle')).toBe(false);
  });

  it('optimizes SVG stylesheets through svgo', () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg"><style>.accent { fill: #ff0000; }</style><rect class="accent" width="10" height="10"/></svg>';
    const result = optimize(svg, { multipass: true });
    expect(result.data).not.toContain('<style>');
    expect(result.data).toContain('fill:red');
  });
});
