import {readFileSync} from 'node:fs';
import {describe, expect, test, vi} from 'vitest';
import HexletCode from '../src/index.js';

const readFixture = (name: string): string =>
    readFileSync(new URL(`../__fixtures__/${name}`, import.meta.url), 'utf8').trim();

describe('HexletCode.formFor', () => {
    const template = {name: 'rob', job: 'hexlet', gender: 'm'};

    test('renders an empty form with the default action and POST method', () => {
        const form = HexletCode.formFor(template, {}, () => {
        });

        expect(form).toBe('<form action="#" method="post"></form>');
    });

    test('uses the supplied URL as the form action', () => {
        const form = HexletCode.formFor(template, {url: '/users'}, () => {
        });

        expect(form).toBe('<form action="/users" method="post"></form>');
    });

    test('supports an empty template', () => {
        const form = HexletCode.formFor({}, {}, () => {
        });

        expect(form).toBe('<form action="#" method="post"></form>');
    });

    test('does not generate fields from template properties', () => {
        const form = HexletCode.formFor({email: 'rob@example.com', age: 30}, {}, () => {
        });

        expect(form).toBe('<form action="#" method="post"></form>');
    });

    test('calls the callback once with a form builder', () => {
        const callback = vi.fn<(form: object) => void>();

        HexletCode.formFor(template, {}, callback);

        expect(callback).toHaveBeenCalledExactlyOnceWith(expect.any(Object));
    });

    test('does not mutate the template or form options', () => {
        const entity = Object.freeze({...template});
        const options = Object.freeze({url: '/users'});

        expect(HexletCode.formFor(entity, options, () => {
        })).toBe(
            '<form action="/users" method="post"></form>',
        );
        expect(entity).toEqual(template);
        expect(options).toEqual({url: '/users'});
    });

    test('renders text inputs and textareas in the callback order', () => {
        const form = HexletCode.formFor(template, {method: 'post'}, (f) => {
            f.input('name');
            f.input('job', {as: 'textarea'});
        });

        expect(form).toBe(readFixture('fields.html'));
    });

    test('adds custom attributes to text inputs', () => {
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('name', {class: 'user-input'});
            f.input('job');
        });

        expect(form).toBe(readFixture('fields-with-attributes.html'));
    });

    test('uses default textarea dimensions and supports an expression callback', () => {
        const form = HexletCode.formFor(template, {}, (f) => f.input('job', {as: 'textarea'}));

        expect(form).toBe(readFixture('textarea.html'));
    });

    test('overrides textarea dimensions with numeric attributes', () => {
        const form = HexletCode.formFor(template, {url: '#'}, (f) =>
            f.input('job', {as: 'textarea', rows: 50, cols: 50}),
        );

        expect(form).toBe(readFixture('textarea-custom-size.html'));
    });

    test('uses custom action and method when rendering fields', () => {
        const form = HexletCode.formFor(template, {url: '/users', method: 'get'}, (f) => {
            f.input('name');
            f.input('job', {as: 'textarea'});
        });

        expect(form).toBe(readFixture('fields-custom-form.html'));
    });

    test('allows overriding input defaults', () => {
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('name', {type: 'email', value: 'rob@example.com'});
        });

        expect(form).toBe(
            '<form action="#" method="post"><label for="name">Name</label><input name="name" type="email" value="rob@example.com"></form>',
        );
    });

    test('passes additional attributes to textareas without rendering the as option', () => {
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('job', {as: 'textarea', class: 'job-input', placeholder: 'Your job'});
        });

        expect(form).toBe(
            '<form action="#" method="post"><label for="job">Job</label><textarea cols="20" rows="40" name="job" class="job-input" placeholder="Your job">hexlet</textarea></form>',
        );
    });

    test('preserves empty strings and converts numeric and boolean field values', () => {
        const form = HexletCode.formFor({name: '', age: 0, active: false}, {}, (f) => {
            f.input('name');
            f.input('age');
            f.input('active');
        });

        expect(form).toBe(
            '<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value=""><label for="age">Age</label><input name="age" type="text" value="0"><label for="active">Active</label><input name="active" type="text" value="false"></form>',
        );
    });

    test('does not mutate template data or field options during rendering', () => {
        const entity = Object.freeze({...template});
        const options = Object.freeze({as: 'textarea' as const, rows: 50, cols: 50});

        const form = HexletCode.formFor(entity, {}, (f) => f.input('job', options));

        expect(form).toBe(readFixture('textarea-custom-size.html'));
        expect(entity).toEqual(template);
        expect(options).toEqual({as: 'textarea', rows: 50, cols: 50});
    });

    test.each(['age', 'toString', 'constructor'])('rejects missing field %s', (name) => {
        expect(() => {
            HexletCode.formFor(template, {url: '/users'}, (f) => {
                f.input('name');
                f.input('job', {as: 'textarea'});
                f.input(name);
            });
        }).toThrowError(new Error(`Field '${name}' does not exist in the template.`));
    });

    test('renders a submit button with Save as the default caption', () => {
        const form = HexletCode.formFor(template, {method: 'post'}, (f) => {
            f.input('name');
            f.input('job', {as: 'textarea'});
            f.submit();
        });

        expect(form).toBe(readFixture('form-with-submit.html'));
    });

    test('renders a submit button with a custom caption', () => {
        const form = HexletCode.formFor(template, {method: 'post'}, (f) => {
            f.input('name');
            f.input('job', {as: 'textarea'});
            f.submit('Wow');
        });

        expect(form).toBe(readFixture('form-with-custom-submit.html'));
    });

    test('renders a submit button without any fields or labels', () => {
        const form = HexletCode.formFor({}, {}, (f) => f.submit());

        expect(form).toBe('<form action="#" method="post"><input type="submit" value="Save"></form>');
    });

    test('preserves the order of input and submit calls', () => {
        const form = HexletCode.formFor(template, {}, (f) => {
            f.submit('Before');
            f.input('name');
            f.submit('After');
        });

        expect(form).toBe(
            '<form action="#" method="post"><input type="submit" value="Before"><label for="name">Name</label><input name="name" type="text" value="rob"><input type="submit" value="After"></form>',
        );
    });

    test('preserves an explicitly empty submit caption', () => {
        const form = HexletCode.formFor({}, {}, (f) => f.submit(''));

        expect(form).toBe('<form action="#" method="post"><input type="submit" value=""></form>');
    });

    test.each([
        ['firstName', 'FirstName'],
        ['job_title', 'Job_title'],
        ['имя', 'Имя'],
        ['URL', 'URL'],
    ])('capitalizes only the first letter of field %s for the default label', (name, label) => {
        const form = HexletCode.formFor({[name]: 'value'}, {}, (f) => f.input(name));

        expect(form).toBe(
            `<form action="#" method="post"><label for="${name}">${label}</label><input name="${name}" type="text" value="value"></form>`,
        );
    });

    test('uses label and labelHtml without adding them to input attributes', () => {
        const form = HexletCode.formFor(template, {method: 'post'}, (f) => {
            f.input('job', {label: 'Profession', labelHtml: {class: 'label-lg'}});
            f.submit();
        });

        expect(form).toBe(readFixture('custom-label.html'));
    });

    test('supports labelHtml with the default label text and separate input attributes', () => {
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('job', {labelHtml: {class: 'label-lg', tabindex: 1}, class: 'job-input'});
        });

        expect(form).toBe(
            '<form action="#" method="post"><label for="job" class="label-lg" tabindex="1">Job</label><input name="job" type="text" value="hexlet" class="job-input"></form>',
        );
    });

    test('supports custom labels and label attributes for textareas', () => {
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('job', {
                as: 'textarea',
                rows: 10,
                class: 'textarea-lg',
                label: 'About your work',
                labelHtml: {class: 'label-lg'},
            });
        });

        expect(form).toBe(readFixture('textarea-custom-label.html'));
    });

    test('preserves an explicitly empty label', () => {
        const form = HexletCode.formFor(template, {}, (f) => f.input('name', {label: ''}));

        expect(form).toBe(
            '<form action="#" method="post"><label for="name"></label><input name="name" type="text" value="rob"></form>',
        );
    });

    test('does not mutate label options or their nested attributes', () => {
        const labelHtml = Object.freeze({class: 'label-lg'});
        const options = Object.freeze({label: 'Profession', labelHtml});
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('job', options);
            f.submit();
        });

        expect(form).toBe(readFixture('custom-label.html'));
        expect(options).toEqual({label: 'Profession', labelHtml: {class: 'label-lg'}});
    });
});
