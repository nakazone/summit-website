<?php
/**
 * Legacy PHP reviews page — redirects to home (reviews UX removed from the site).
 */
require __DIR__ . '/config.php';
header('Location: ' . base_url('/'), true, 301);
exit;
