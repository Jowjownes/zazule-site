<?php
/**
 * Zazulê — Funções de header para mega menu
 * Colar em: Code Snippets Plugin → "Add Snippet" → PHP snippet
 * OU em functions.php do tema filho
 */

/**
 * Retorna subcategorias de produto por parent ID.
 *
 * @param int $parent_id  ID da categoria pai no WooCommerce
 * @param int $limit      Máximo de subcategorias (padrão 30)
 * @return WP_Term[]
 */
function zz_get_subcategories( $parent_id = 0, $limit = 30 ) {
    $terms = get_terms([
        'taxonomy'   => 'product_cat',
        'parent'     => absint( $parent_id ),
        'hide_empty' => true,
        'number'     => $limit,
        'orderby'    => 'name',
        'order'      => 'ASC',
    ]);

    if ( is_wp_error( $terms ) || empty( $terms ) ) {
        return [];
    }

    return $terms;
}

/**
 * Renderiza lista de subcategorias como <li><a> para mega menus.
 *
 * @param int    $parent_id  ID da categoria pai
 * @param string $cta_prefix Prefixo para data-cta (ex: "header_presentear")
 * @return string HTML seguro
 */
function zz_render_subcategory_links( $parent_id, $cta_prefix = 'header_cat' ) {
    $terms = zz_get_subcategories( $parent_id );

    if ( empty( $terms ) ) {
        return '';
    }

    $output = '';

    foreach ( $terms as $term ) {
        $url    = esc_url( get_term_link( $term ) );
        $name   = esc_html( $term->name );
        $slug   = esc_attr( $term->slug );
        $cta    = esc_attr( $cta_prefix . '_' . $slug );

        $output .= '<li><a href="' . $url . '" class="zz-mega-link" data-cta="' . $cta . '">' . $name . '</a></li>';
    }

    return $output;
}

/**
 * Helper: URL de categoria por ID (para títulos de coluna nos mega menus).
 *
 * @param int $term_id
 * @return string URL
 */
function zz_cat_url( $term_id ) {
    $url = get_term_link( absint( $term_id ), 'product_cat' );
    return is_wp_error( $url ) ? '#' : esc_url( $url );
}
