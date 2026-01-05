package com.example;

import java.util.List;
import java.util.ArrayList;

/**
 * This is a Javadoc comment
 * Used for documentation
 */
public class Example {
    // Single line comment
    private String name;

    /*
     * Multi-line comment
     * across multiple lines
     */
    public Example(String name) {
        this.name = name; // inline comment
    }

    /**
     * Gets the name
     * @return the name string
     */
    public String getName() {
        return name;
    }

    /* Short multi-line on one line */
    public void setName(String name) {
        this.name = name;
    }
}
