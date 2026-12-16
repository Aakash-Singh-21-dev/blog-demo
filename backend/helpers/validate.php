<?php
function is_valid_email(string $email): bool
{
    // 1. Format check
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return false;
    }

    // 2. Domain check: take everything after the last @
    $domain = substr(strrchr($email, '@'), 1);

    // The domain must have mail (MX) records, or at least an address (A) record
    return checkdnsrr($domain . '.', 'MX') || checkdnsrr($domain . '.', 'A');
}