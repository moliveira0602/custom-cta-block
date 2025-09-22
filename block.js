(function() {
    var el = wp.element.createElement;
    var registerBlockType = wp.blocks.registerBlockType;
    var RichText = wp.blockEditor.RichText;
    var InspectorControls = wp.blockEditor.InspectorControls;
    var PanelBody = wp.components.PanelBody;
    var TextControl = wp.components.TextControl;

    registerBlockType('customblocks/cta', {
        title: 'Call to Action',
        description: 'A simple call to action block',
        icon: 'megaphone',
        category: 'design',
        
        attributes: {
            title: {
                type: 'string',
                source: 'html',
                selector: 'h2',
                default: 'Welcome to Our Service'
            },
            description: {
                type: 'string',
                source: 'html',
                selector: 'p',
                default: 'This is a description for your call to action block.'
            },
            buttonText: {
                type: 'string',
                default: 'Learn More'
            },
            buttonUrl: {
                type: 'string',
                default: '#'
            }
        },

        edit: function(props) {
            var attributes = props.attributes;
            var setAttributes = props.setAttributes;

            function onChangeTitle(value) {
                setAttributes({ title: value });
            }

            function onChangeDescription(value) {
                setAttributes({ description: value });
            }

            function onChangeButtonText(value) {
                setAttributes({ buttonText: value });
            }

            function onChangeButtonUrl(value) {
                setAttributes({ buttonUrl: value });
            }

            return el(
                'div',
                { className: 'cta-block' },
                [
                    el(InspectorControls, { key: 'inspector' },
                        el(PanelBody, { 
                            title: 'Button Settings', 
                            initialOpen: true 
                        },
                            [
                                el(TextControl, {
                                    label: 'Button Text',
                                    value: attributes.buttonText,
                                    onChange: onChangeButtonText,
                                    key: 'button-text'
                                }),
                                el(TextControl, {
                                    label: 'Button URL',
                                    value: attributes.buttonUrl,
                                    onChange: onChangeButtonUrl,
                                    key: 'button-url'
                                })
                            ]
                        )
                    ),
                    el(RichText, {
                        key: 'title',
                        tagName: 'h2',
                        className: 'cta-title',
                        placeholder: 'Add your title...',
                        value: attributes.title,
                        onChange: onChangeTitle
                    }),
                    el(RichText, {
                        key: 'description',
                        tagName: 'p',
                        className: 'cta-description',
                        placeholder: 'Add your description...',
                        value: attributes.description,
                        onChange: onChangeDescription
                    }),
                    el(
                        'div',
                        { key: 'button-wrapper', className: 'cta-button-wrapper' },
                        el(
                            'a',
                            {
                                href: attributes.buttonUrl,
                                className: 'cta-button'
                            },
                            attributes.buttonText
                        )
                    )
                ]
            );
        },

        save: function(props) {
            var attributes = props.attributes;

            return el(
                'div',
                { className: 'cta-block' },
                [
                    el(RichText.Content, {
                        key: 'title',
                        tagName: 'h2',
                        className: 'cta-title',
                        value: attributes.title
                    }),
                    el(RichText.Content, {
                        key: 'description',
                        tagName: 'p',
                        className: 'cta-description',
                        value: attributes.description
                    }),
                    el(
                        'div',
                        { key: 'button-wrapper', className: 'cta-button-wrapper' },
                        el(
                            'a',
                            {
                                href: attributes.buttonUrl,
                                className: 'cta-button'
                            },
                            attributes.buttonText
                        )
                    )
                ]
            );
        }
    });
})();