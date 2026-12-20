import {describe, expect, test} from 'vitest';
import Tag from '../src/Tag.js';

describe('Tag', () => {
    const examples: [string, Record<string, string>, string, string][] = [
        ['br', {}, '', '<br>'],
        ['img', {src: 'path/to/image'}, '', '<img src="path/to/image">'],
        ['input', {type: 'submit', value: 'Save'}, '', '<input type="submit" value="Save">'],
        ['label', {}, 'Email', '<label>Email</label>'],
        ['label', {for: 'email'}, 'Email', '<label for="email">Email</label>'],
        ['div', {}, '', '<div></div>'],
    ];

    test.each(examples)(
        'renders <%s> with attributes %j and content %j',
        (name, attributes, content, expected) => {
            expect(new Tag(name, attributes, content).toString()).toBe(expected);
        },
    );

    test('uses empty attributes and content by default', () => {
        expect(new Tag('br').toString()).toBe('<br>');
        expect(new Tag('div').toString()).toBe('<div></div>');
    });

    test('renders an empty paired tag with attributes', () => {
        expect(new Tag('form', {method: 'post', action: '/users'}).toString()).toBe(
            '<form method="post" action="/users"></form>',
        );
    });

    test.each([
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
    ])('renders void <%s> without content or a closing tag', (name) => {
        expect(new Tag(name, {}, 'ignored').toString()).toBe(`<${name}>`);
    });

    test.each(['BR', 'Img', 'INPUT'])('recognizes case-insensitive void <%s>', (name) => {
        expect(new Tag(name).toString()).toBe(`<${name}>`);
    });

    test('preserves nested HTML in paired tags', () => {
        const input = new Tag('input', {name: 'email'}).toString();
        expect(new Tag('form', {method: 'post'}, input).toString()).toBe(
            '<form method="post"><input name="email"></form>',
        );
    });

    test('preserves empty attribute values', () => {
        expect(new Tag('input', {value: ''}).toString()).toBe('<input value="">');
    });
});
