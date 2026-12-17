import * as Blockly from 'blockly'
import { TEXT_SLICE_BLOCK, TEXT_SLICE_VALUE_PORT } from '../textSlice'

const RENDERER_NAME = 'templateCardRenderer'

class TemplateCardConstants extends Blockly.zelos.ConstantProvider {
  constructor() {
    super(4)
    this.CORNER_RADIUS = 12
    this.MIN_BLOCK_HEIGHT = 36
    this.MIN_BLOCK_WIDTH = 108
    this.DUMMY_INPUT_MIN_HEIGHT = 28
    this.DUMMY_INPUT_SHADOW_MIN_HEIGHT = 28
    this.EMPTY_INLINE_INPUT_HEIGHT = 24
    this.FIELD_BORDER_RECT_HEIGHT = 22
    this.FIELD_TEXT_FONTSIZE = 13
    this.FIELD_TEXT_FONTWEIGHT = '500'
    this.FIELD_TEXT_FONTFAMILY = '"Microsoft YaHei", "PingFang SC", sans-serif'
    this.FULL_BLOCK_FIELDS = false
  }
}

class TextSliceRenderInfo extends Blockly.zelos.RenderInfo {
  override addInput_(input: Blockly.Input, row: Blockly.blockRendering.Row) {
    super.addInput_(input, row)
    if (input.name !== TEXT_SLICE_VALUE_PORT || input.connection?.isConnected()) return

    const slot = row.elements[row.elements.length - 1]
    if (slot && Blockly.blockRendering.Types.isInlineInput(slot)) {
      slot.width -= this.constants_.EMPTY_INLINE_INPUT_PADDING - this.constants_.SMALL_PADDING
    }
  }
}

class TemplateCardRenderer extends Blockly.zelos.Renderer {
  protected override makeConstants_() {
    return new TemplateCardConstants()
  }

  protected override makeRenderInfo_(block: Blockly.BlockSvg) {
    return block.type === TEXT_SLICE_BLOCK
      ? new TextSliceRenderInfo(this, block)
      : super.makeRenderInfo_(block)
  }
}

export const registerTemplateCardRenderer = () => {
  if (!Blockly.registry.hasItem(Blockly.registry.Type.RENDERER, RENDERER_NAME)) {
    Blockly.registry.register(
      Blockly.registry.Type.RENDERER,
      RENDERER_NAME,
      TemplateCardRenderer,
    )
  }

  return RENDERER_NAME
}
