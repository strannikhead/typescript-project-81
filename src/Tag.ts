const voidTags = new Set([
    'area',
    'base',
    'br',
    'col',
    'embed',
    'hr',
    'img',
    'input',
    'link',
    'meta',
    'source',
    'track',
    'wbr',
]);

export default class Tag {
    constructor(
        private readonly name: string,
        private readonly attributes: Attributes = {},
        private readonly content: string = '',
    ) {
    }

    toString(): string {
        const attributes = Object.entries(this.attributes).map(([name, value]) => `${name}="${value}"`);
        const openingTag = `<${[this.name, ...attributes].join(' ')}>`;

        if (voidTags.has(this.name.toLowerCase())) {
            return openingTag;
        }

        return `${openingTag}${this.content}</${this.name}>`;
    }
}
import type {Attributes} from './Form.js';
