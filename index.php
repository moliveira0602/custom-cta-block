<?php
/**
 * Plugin Name: Custom CTA Block
 * Description: A simple Gutenberg block example (Call to Action).
 * Version: 1.0.0
 * Author: Marcos Oliveira
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function custom_cta_block_init() {
    
    wp_register_script(
        'custom-cta-block-script',
        plugins_url( 'block.js', __FILE__ ),
        array( 'wp-blocks', 'wp-element', 'wp-editor', 'wp-components', 'wp-i18n' ),
        filemtime( plugin_dir_path( __FILE__ ) . 'block.js' )
    );

    
    wp_register_style(
        'custom-cta-block-editor-style',
        plugins_url( 'editor.css', __FILE__ ),
        array( 'wp-edit-blocks' ),
        filemtime( plugin_dir_path( __FILE__ ) . 'editor.css' )
    );

    
    wp_register_style(
        'custom-cta-block-style',
        plugins_url( 'style.css', __FILE__ ),
        array(),
        filemtime( plugin_dir_path( __FILE__ ) . 'style.css' )
    );

    
    register_block_type( 'customblocks/cta', array(
        'editor_script' => 'custom-cta-block-script',
        'editor_style'  => 'custom-cta-block-editor-style',
        'style'         => 'custom-cta-block-style',
    ) );
}

add_action( 'init', 'custom_cta_block_init' );